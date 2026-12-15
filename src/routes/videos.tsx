import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { VideoCard } from "@/components/video-card";
import { CATEGORIES, CHANNEL, videoSearch, type Category } from "@/data/channel";
import { useSuspenseQuery } from "@tanstack/react-query";
import { uploadsQuery } from "@/lib/feeds.queries";
import { FeedStatus } from "@/components/feed-status";
import { FeedError, FeedNotFound } from "@/components/feed-error";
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
          "Recent public TechElodeon uploads with real YouTube titles, publication dates and available view counts.",
      },
      { property: "og:title", content: "All Videos — TechElodeon" },
      {
        property: "og:description",
        content: "Recent TechElodeon uploads, directly from YouTube’s public feed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): VideosSearch => {
    return isCategory(search["category"]) ? { category: search["category"] } : {};
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(uploadsQuery()),
  errorComponent: FeedError,
  notFoundComponent: FeedNotFound,
  component: VideosPage,
});

function VideosPage() {
  const { category } = Route.useSearch();
  const { data: feed } = useSuspenseQuery(uploadsQuery());
  const VIDEOS = feed.videos;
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
            YouTube’s public feed shows up to 15 recent uploads. Titles, dates and available view counts come directly from YouTube. Counts may lag; a missing count is never shown as zero.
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

      <p className="mt-6 text-sm text-muted-foreground">{VIDEOS.length} uploads returned · Checked {new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(feed.checkedAt))} UTC</p>
      <FeedStatus error={feed.error} empty={!VIDEOS.length} />

      {shown.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((video, index) => (
            <VideoCard key={video.id} video={video} priority={index === 0} />
          ))}
        </div>
      ) : category && VIDEOS.length > 0 ? (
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
      ) : null}
    </div>
  );
}
