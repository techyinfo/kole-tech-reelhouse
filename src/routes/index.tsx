import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Youtube } from "lucide-react";

import { useSuspenseQuery } from "@tanstack/react-query";
import { uploadsQuery, newsQuery } from "@/lib/feeds.queries";
import { FeedStatus } from "@/components/feed-status";
import { NewsList } from "@/components/news-list";
import { FeedError, FeedNotFound } from "@/components/feed-error";
import { VideoCard } from "@/components/video-card";
import {
  CATEGORIES,
  CATEGORY_META,
  CHANNEL,
  videoSearch,
} from "@/data/channel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechElodeon — Tech, nothing else" },
      {
        name: "description",
        content:
          "TechElodeon is a tech-only YouTube channel. Home lab builds, local AI, networking, security and dev tools, explained properly with no lifestyle filler.",
      },
      { property: "og:title", content: "TechElodeon — Tech, nothing else" },
      {
        property: "og:description",
        content:
          "Tech-only videos and the latest technology headlines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => { await Promise.all([context.queryClient.ensureQueryData(uploadsQuery()), context.queryClient.ensureQueryData(newsQuery())]); },
  errorComponent: FeedError,
  notFoundComponent: FeedNotFound,
  component: Index,
});

const PROMISES = [
  {
    title: "No lifestyle filler",
    body: "No sponsor intro, no vlog segment, no ten minutes of talking before the useful part starts.",
  },
  {
    title: "Tested on real hardware",
    body: "Every claim in a video comes from a machine I actually own and broke at least once.",
  },
  {
    title: "Series, not one-offs",
    body: "Topics build on each other, so a playlist takes you from zero to a working setup.",
  },
];

function SectionHeading({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        <span className="mr-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary font-mono text-xs font-bold text-primary-foreground">{index}</span>
        {title}
      </h2>
      {note ? (
        <p className="rounded-full border-2 border-foreground bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
          {note}
        </p>
      ) : null}
    </div>
  );
}

function Index() {
  const { data: feed } = useSuspenseQuery(uploadsQuery());
  const { data: news } = useSuspenseQuery(newsQuery());
  const latest = feed.videos.slice(0, 6);
  const featured = latest[0];
  const stats = [{ value: String(feed.videos.length), label: "Feed uploads" }, { value: String(CATEGORIES.length), label: "Tech topics" }, { value: "1", label: "Rule: tech only" }];

  return (
    <div>
      <section className="border-b-2 border-foreground bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <p className="inline-flex rounded-full border-2 border-foreground bg-background px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-foreground">
              Tech only · {CHANNEL.handle}
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
              Tech,
              <br />
              nothing else.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed font-medium">
              {CHANNEL.blurb}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={CHANNEL.subscribeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-5 py-3 text-sm font-bold text-background transition-transform hover:-translate-y-0.5"
              >
                <Youtube className="h-4 w-4" aria-hidden />
                Subscribe on YouTube
              </a>
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-5 py-3 text-sm font-bold text-foreground shadow-pop-sm transition-transform hover:-translate-y-0.5"
              >
                Browse the library
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/games" className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-5 py-3 text-sm font-bold text-foreground shadow-pop-sm transition-transform hover:-translate-y-0.5">Play tech games <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse rounded-xl border-2 border-foreground bg-background p-4 text-foreground shadow-pop-sm">
                  <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-3xl font-extrabold text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="text-foreground lg:rotate-2 lg:pl-6">
            {featured ? (
              <div>
                <p className="mb-3 inline-flex rounded-full border-2 border-foreground bg-foreground px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                  Latest upload
                </p>
                <VideoCard video={featured} priority />
              </div>
            ) : <FeedStatus error={feed.error} empty />}
          </div>
        </div>
      </section>

      <section className="border-b-2 border-foreground bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-6 py-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Index
          </span>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to="/videos"
              search={videoSearch(category)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-background px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${CATEGORY_META[category].dot}`}
                aria-hidden
              />
              {category}
              
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading index="01" title="Latest uploads" note="Direct from YouTube" />
        <FeedStatus error={feed.error} empty={!feed.videos.length} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-5 py-3 text-sm font-bold text-foreground shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            Browse all uploads
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-y-2 border-foreground bg-accent">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading index="02" title="Tech news" note="Headlines from Engadget" />
          <NewsList feed={{ ...news, stories: news.stories.slice(0, 4) }} />
          <Link to="/news" className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-5 py-3 text-sm font-bold text-foreground shadow-pop-sm transition-transform hover:-translate-y-0.5">All tech headlines →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading index="03" title="The one rule" note="Tech only" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="rounded-xl border-2 border-foreground bg-card p-6 shadow-pop">
              <h3 className="font-display text-xl font-bold text-foreground">
                {promise.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{promise.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t-2 border-foreground bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {CHANNEL.schedule}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-background/80">
              Subscribe and you get the build, the benchmark, and the part that broke — in the same
              video.
            </p>
          </div>
          <a
            href={CHANNEL.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Youtube className="h-4 w-4" aria-hidden />
            Subscribe
          </a>
        </div>
      </section>
    </div>
  );
}
