import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { VideoCard } from "@/components/video-card";
import { CATEGORIES, CHANNEL, VIDEOS, videoSearch, type Category } from "@/data/channel";
import { cn } from "@/lib/utils";

type VideosSearch = { category?: Category };

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "All Videos — TechElodeon" },
      {
        name: "description",
        content:
          "Every TechElodeon upload: home lab builds, local AI, networking, security, hardware and dev tools. Filter by topic.",
      },
      { property: "og:title", content: "All Videos — TechElodeon" },
      {
        property: "og:description",
        content: "The full TechElodeon library, filtered by tech topic.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): VideosSearch => {
    return isCategory(search["category"]) ? { category: search["category"] } : {};
  },
  component: VideosPage,
});

function VideosPage() {
  const { category } = Route.useSearch();
  const active = category ?? "All";
  const shown = category ? VIDEOS.filter((video) => video.category === category) : VIDEOS;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
            The library
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Every upload
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {VIDEOS.length} videos, {CATEGORIES.length} topics, zero lifestyle segments. Pick a
            topic or watch the whole thing in order.
          </p>
        </div>
        <a
          href={CHANNEL.subscribeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm bg-primary px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          Subscribe
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((option) => {
          const isActive = option === active;
          return (
            <Link
              key={option}
              to="/videos"
              search={videoSearch(option)}
              className={cn(
                "rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
              )}
            >
              {option}
            </Link>
          );
        })}
      </div>

      {shown.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-md border border-dashed border-border p-10 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            Nothing filed under {active} yet.
          </p>
          <Link
            to="/videos"
            search={{}}
            className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Show everything
          </Link>
        </div>
      )}
    </div>
  );
}
