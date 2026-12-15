import { createFileRoute } from "@tanstack/react-router";
import { AIWorkspace } from "@/components/ai-workspace";
export const Route = createFileRoute("/ai/$threadId")({
  head: () => ({
    meta: [
      { title: "Private AI Chat — TechElodeon" },
      { name: "description", content: "Your private TechElodeon AI conversation." },
      { property: "og:title", content: "Private AI Chat — TechElodeon" },
      { property: "og:description", content: "Sign in to access your saved conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ChatPage,
});
function ChatPage() {
  const { threadId } = Route.useParams();
  return <AIWorkspace threadId={threadId} />;
}
