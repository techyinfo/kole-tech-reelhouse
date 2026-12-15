import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Youtube } from "lucide-react";

import { CategoryChip } from "@/components/category-icon";
import { VideoCard } from "@/components/video-card";
import {
  CATEGORIES,
  CATEGORY_META,
  CHANNEL,
  EPISODE_TOTAL,
  LATEST_VIDEOS,
  SERIES,
  VIDEOS,
  countFor,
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
          "Home lab builds, local AI, networking, security and dev tools. New upload every Saturday, 09:00.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS = [
  { value: String(VIDEOS.length), label: "Uploads" },
  { value: String(CATEGORIES.length), label: "Topics" },
  { value: String(EPISODE_TOTAL), label: "Series episodes" },
  { value: "1", label: "Rule: tech only" },
];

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
    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
        <span className="mr-3 font-mono text-sm font-normal text-primary">{index}</span>
        {title}
      </h2>
      {note ? (
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {note}
        </p>
      ) : null}
    </div>
  );
}

function Index() {
  const featured = LATEST_VIDEOS[0];

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
              Tech only · {CHANNEL.handle}
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.03] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Tech,
              <br />
              nothing else.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {CHANNEL.blurb}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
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
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:pl-6">
            {featured ? (
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Latest upload
                </p>
                <VideoCard video={featured} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-6 py-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Index
          </span>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to="/videos"
              search={videoSearch(category)}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${CATEGORY_META[category].dot}`}
                aria-hidden
              />
              {category}
              <span className="text-muted-foreground">{countFor(category)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading index="01" title="Latest uploads" note="New every Saturday" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80"
          >
            See all {VIDEOS.length} videos
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading index="02" title="Series" note="Watch in order" />
          <ol className="mt-8 divide-y divide-border">
            {SERIES.map((series, position) => (
              <li
                key={series.name}
                className="grid gap-4 py-6 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {String(position + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {series.name}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {series.blurb}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <CategoryChip category={series.category} />
                  <span className="font-mono text-xs text-muted-foreground">
                    {series.episodes} episodes
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading index="03" title="The one rule" note="Tech only" />
        <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="bg-background p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {promise.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{promise.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              {CHANNEL.schedule}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/85">
              Subscribe and you get the build, the benchmark, and the part that broke — in the same
              video.
            </p>
          </div>
          <a
            href={CHANNEL.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-background px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-card"
          >
            <Youtube className="h-4 w-4" aria-hidden />
            Subscribe
          </a>
        </div>
      </section>
    </div>
  );
}
