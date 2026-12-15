import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { messageSchema } from "./chat";

export const listChats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ offset: z.number().int().min(0) }))
  .handler(async ({ context, data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data: rows, error } = await context.supabase
      .from("ai_threads")
      .select("id,title,updated_at")
      .eq("user_id", context.userId)
      .order("updated_at", { ascending: false })
      .order("id", { ascending: false })
      .range(data.offset, data.offset + 19);
    if (error) throw new Error("Couldn’t load your chats.");
    return { threads: rows, nextOffset: rows.length ? data.offset + rows.length : null };
  });
export const createChat = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("ai_threads")
      .insert({ user_id: context.userId })
      .select("id")
      .single();
    if (error) throw new Error("Couldn’t create your chat.");
    return data;
  });
export const readChat = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ threadId: z.string().uuid(), offset: z.number().int().min(0) }))
  .handler(async ({ context, data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data: thread, error: threadError } = await context.supabase
      .from("ai_threads")
      .select("id,title")
      .eq("id", data.threadId)
      .eq("user_id", context.userId)
      .maybeSingle();
    if (threadError || !thread)
      throw new Error("This chat is unavailable or belongs to another account.");
    const { data: rows, error } = await context.supabase
      .from("ai_messages")
      .select("id,role,parts,created_at")
      .eq("thread_id", data.threadId)
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(data.offset, data.offset + 39);
    if (error) throw new Error("Couldn’t load the messages.");
    return {
      thread,
      messages: rows.map((row) => messageSchema.parse(row)),
      nextOffset: rows.length ? data.offset + rows.length : null,
    };
  });
