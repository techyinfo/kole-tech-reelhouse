import { createFileRoute } from "@tanstack/react-router";
import { chatResponse } from "@/lib/chat.server";
export const Route = createFileRoute("/api/chat")({
  server: { handlers: { POST: ({ request }) => chatResponse(request) } },
});
