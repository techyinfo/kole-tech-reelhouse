import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Youtube } from "lucide-react";

import { CATEGORIES, CHANNEL, EPISODE_TOTAL, SERIES, VIDEOS } from "@/data/channel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — TechElodeon" },
      {
        name: "description",
        content:
          "Why TechElodeon exists: a tech-only YouTube channel covering home lab, local AI, networking, security and dev tools, with a new upload every Saturday.",
      },
      { property: "og:title", content: "About — TechElodeon" },
      {
        property: "og:description",
        content: "A tech-only channel: no lifestyle filler, just builds, benchmarks and fixes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    title: "Tech only",
    body: "If a video is not about hardware, software, AI, networks, security, or the tools used to build them, it does not get made.",
  },
  {
    title: "Show the failure",
    body: "The part where something breaks is the useful part. Those edits stay in.",
  },
  {
    title: "Name the trade-off",
    body: "Every recommendation comes with what it costs: money, time, noise, power, or complexity.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">About</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        A channel that stays in its lane.
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          TechElodeon started because every tech video I wanted to watch had eight minutes of
          preamble before the useful part. So this channel does the opposite: open with the result,
          then walk through how it was built.
        </p>
        <p>
          The coverage is deliberately narrow. {CATEGORIES.join(", ")} — that is the whole list. No
          vlogs, no desk setups for their own sake, no unboxing something I have not used.
        </p>
        <p>
          Right now that is {VIDEOS.length} uploads and {EPISODE_TOTAL} episodes across{" "}
          {SERIES.length} series, with {CHANNEL.schedule.toLowerCase()}.
        </p>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
        {PRINCIPLES.map((principle) => (
          <div key={principle.title} className="bg-background p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {principle.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <h2 className="font-display text-2xl font-semibold text-foreground">What you get</h2>
        <ul className="mt-4 space-y-3">
          {SERIES.map((series) => (
            <li key={series.name} className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-base font-semibold text-foreground">
                {series.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {series.episodes} episodes
              </span>
              <span className="text-sm text-muted-foreground">{series.blurb}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
        <a
          href={CHANNEL.subscribeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Youtube className="h-4 w-4" aria-hidden />
          Subscribe on YouTube
        </a>
        <Link
          to="/videos"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground"
        >
          Browse the library
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <a
          href={`mailto:${CHANNEL.email}`}
          className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {CHANNEL.email}
        </a>
      </div>
    </div>
  );
}
