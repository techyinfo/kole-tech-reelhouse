import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { deleteAccountSchema } from "./account-options";

export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(deleteAccountSchema)
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { deleteOwnAccount } = await import("./account.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return deleteOwnAccount(context.userId, context.supabase, supabaseAdmin);
  });