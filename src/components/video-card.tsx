import { Play } from "lucide-react";

import { CategoryChip } from "@/components/category-icon";
import { type Video } from "@/data/channel";
import { formatPublished } from "@/lib/feeds";
import { cn } from "@/lib/utils";

export function VideoCard({ video, className, priority = false }: { video: Video; className?: string; priority?: boolean }) {

  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-pop transition-transform hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden border-b-2 border-foreground bg-secondary">
        <img src={video.thumbnail} alt="" width={480} height={270} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground bg-primary text-primary-foreground shadow-pop-sm transition-transform group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4" aria-hidden />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          {video.category ? <CategoryChip category={video.category} /> : <span className="font-mono text-[11px] text-primary">YouTube upload</span>}
          <span className="font-mono text-[11px] text-muted-foreground">{video.views === null ? "Views unavailable" : `${new Intl.NumberFormat("en-US").format(Number(video.views))} views`}</span>
        </div>
        <h3 className="font-display text-lg leading-snug font-bold text-foreground">
          {video.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{video.description}</p>
        <p className="mt-auto font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {formatPublished(video.published)}
        </p>
      </div>
    </a>
  );
}
