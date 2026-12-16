import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { newsQuery } from "@/lib/feeds.queries";
import { NewsList } from "@/components/news-list";
import { FeedError, FeedNotFound } from "@/components/feed-error";
export const Route = createFileRoute("/news")({
  head: () => ({ meta: [{ title: "Tech News — TechElodeon" }, { name: "description", content: "Recent technology headlines from Engadget, with links to original reporting." }, { property: "og:title", content: "Tech News — TechElodeon" }, { property: "og:description", content: "Recent technology headlines and original source links." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(newsQuery()),
  errorComponent: FeedError, notFoundComponent: FeedNotFound,
  component: NewsPage,
});
function NewsPage() {
  const { data, isFetching } = useSuspenseQuery(newsQuery());
  const client = useQueryClient();
  return <div className="mx-auto max-w-4xl px-6 py-14">
    <p className="font-mono text-xs uppercase tracking-widest text-primary">The latest in technology</p>
    <h1 className="mt-3 font-display text-5xl font-semibold">Tech news</h1>
    <p className="mt-5 text-muted-foreground">Up to 30 recent headlines from Engadget, depending on its public feed. Open any story to read the original reporting. News stays here on the website, not in newsletter emails.</p>
    <button type="button" disabled={isFetching} className="my-6 text-sm text-primary disabled:opacity-50" onClick={() => client.invalidateQueries({ queryKey: ["tech-news"] })}>{isFetching ? "Refreshing…" : "Refresh headlines"}</button>
    <NewsList feed={data} />
  </div>;
}
