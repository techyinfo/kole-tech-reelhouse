import { useQueryClient } from "@tanstack/react-query";
import { CHANNEL } from "@/data/channel";
export function FeedStatus({ error, empty = false }: { error: string | null; empty?: boolean }) {
  const client = useQueryClient();
  if (!error && !empty) return null;
  return <div className="my-8 rounded-md border border-dashed border-border p-8 text-center" role="status">
    <p className="text-muted-foreground">{error ?? "YouTube’s public feed currently lists no uploads for @techelodeon."}</p>
    {!error && <p className="mt-3 text-sm text-muted-foreground">Only public uploads returned by YouTube appear here. No placeholder videos are shown.</p>}
    <div className="mt-5 flex flex-wrap justify-center gap-5 text-sm text-primary">
      <button type="button" onClick={() => client.invalidateQueries({ queryKey: ["youtube"] })}>Refresh uploads</button>
      <a href={CHANNEL.url} target="_blank" rel="noreferrer">Visit the YouTube channel ↗</a>
    </div>
  </div>;
}
