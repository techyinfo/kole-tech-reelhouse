import { formatPublished, type NewsFeed } from "@/lib/feeds";
export function NewsList({ feed }: { feed: NewsFeed }) {
  return <div>
    {feed.error ? <p role="status" className="my-8 text-muted-foreground">{feed.error}</p> : feed.stories.length === 0 ? <p className="my-8 text-muted-foreground">No headlines are available right now.</p> :
      <ol className="mt-8 grid gap-4">{feed.stories.map((story) => <li key={story.id} className="rounded-xl border-2 border-foreground bg-background p-5 shadow-pop-sm">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Engadget · {formatPublished(story.published)}</p>
        <a href={story.url} target="_blank" rel="noreferrer" className="font-display text-xl font-bold text-foreground underline-offset-4 hover:underline hover:decoration-primary hover:decoration-4">{story.title} ↗</a>
      </li>)}</ol>}
  </div>;
}
