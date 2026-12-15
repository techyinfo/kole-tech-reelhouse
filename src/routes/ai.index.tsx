import { createFileRoute } from "@tanstack/react-router";
import { AIWorkspace } from "@/components/ai-workspace";
export const Route = createFileRoute("/ai/")({
  head: () => ({
    meta: [
      { title: "AI Helper — TechElodeon" },
      {
        name: "description",
        content: "Free signed-in help with game creation, technology, and web research.",
      },
      { property: "og:title", content: "AI Helper — TechElodeon" },
      {
        property: "og:description",
        content: "Learn games and tech, with saved private chats and web sources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AIWorkspace />,
});
