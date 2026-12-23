import { createFileRoute } from "@tanstack/react-router";
import { GameArcade } from "@/components/game-arcade";

export const Route = createFileRoute("/games")({
  head: () => ({ meta: [
    { title: "Games — TechElodeon" },
    { name: "description", content: "Play Tech Match and Binary Builder: free, tech-themed memory and logic games on TechElodeon." },
    { property: "og:title", content: "Games — TechElodeon" },
    { property: "og:description", content: "Two playable tech challenges. Match hardware pairs and learn binary, on your phone or computer." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Games,
});

function Games() {
  return <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
    <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">TechElodeon / Play lab</p>
    <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight sm:text-6xl">A little play.<br />A little brainpower.</h1>
    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Step away from the feed. Put your memory and logic to work with two bite-sized tech games.</p>
    <p className="mt-5 font-mono text-xs text-muted-foreground">FREE TO PLAY · NO SIGN-IN NEEDED · TOUCH & KEYBOARD</p>
    <div className="mt-10"><GameArcade /></div>
    <p className="mt-6 text-sm text-muted-foreground">Scores last for this visit only. Restart whenever you like.</p>
  </main>;
}