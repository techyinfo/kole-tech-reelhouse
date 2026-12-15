import { z } from "zod";

export const sourceSchema = z.object({
  type: z.literal("source-url"),
  sourceId: z.string(),
  url: z
    .string()
    .url()
    .refine((url) => url.startsWith("https://")),
  title: z.string(),
});
export const partSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), text: z.string() }),
  sourceSchema,
  z.object({
    type: z.literal("data-search"),
    data: z.object({ status: z.enum(["running", "completed", "failed"]) }),
  }),
]);
export const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(partSchema),
});
export type ChatMessage = z.infer<typeof messageSchema>;
export type ChatPart = z.infer<typeof partSchema>;
export const sendChatSchema = z.object({
  threadId: z.string().uuid(),
  requestId: z.string().uuid(),
  text: z.string().trim().min(1).max(8000),
  webSearch: z.boolean(),
});
export const chatEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), delta: z.string() }),
  z.object({ type: z.literal("search"), status: z.enum(["running", "completed", "failed"]) }),
  z.object({ type: z.literal("done"), message: messageSchema }),
  z.object({ type: z.literal("error"), message: z.string() }),
]);
export function messageText(message: ChatMessage) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}
export function cleanCitations(text: string) {
  return text.replace(/\uE200[^\uE201]*\uE201/g, "");
}
export function sourcePart(url: string, title: string, id: string) {
  const result = sourceSchema.safeParse({ type: "source-url", url, title, sourceId: id });
  return result.success ? result.data : null;
}
export function chatTitle(text: string) {
  return text.trim().replace(/\s+/g, " ").slice(0, 70) || "New chat";
}
