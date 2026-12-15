import { Play } from "lucide-react";

import { CategoryChip } from "@/components/category-icon";
import { CATEGORY_META, CHANNEL, type Video } from "@/data/channel";
import { cn } from "@/lib/utils";

export function VideoCard({ video, className }: { video: Video; className?: string }) {
  const meta = CATEGORY_META[video.category];

  return (
    <a
      href={CHANNEL.url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/60",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden border-b border-border bg-secondary">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(120% 110% at 18% 0%, color-mix(in oklab, ${meta.cssVar} 26%, transparent), transparent 68%)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 rule-grid opacity-60" aria-hidden />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/25 bg-background/80 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <Play className="ml-0.5 h-4 w-4" aria-hidden />
          </span>
        </div>
        <span className="absolute bottom-2 right-2 rounded-sm bg-background/90 px-1.5 py-0.5 font-mono text-[11px] text-foreground">
          {video.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <CategoryChip category={video.category} />
          <span className="font-mono text-[11px] text-muted-foreground">{video.views} views</span>
        </div>
        <h3 className="font-display text-lg leading-snug font-semibold text-foreground">
          {video.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{video.description}</p>
        <p className="mt-auto font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {video.series} · {video.published}
        </p>
      </div>
    </a>
  );
}
