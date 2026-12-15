import { Code2, Cpu, Network, ShieldCheck, Sparkles, Wrench, type LucideIcon } from "lucide-react";

import { CATEGORY_META, type Category } from "@/data/channel";
import { cn } from "@/lib/utils";

const ICONS: Record<Category, LucideIcon> = {
  Hardware: Cpu,
  Software: Code2,
  AI: Sparkles,
  Networking: Network,
  Security: ShieldCheck,
  "Dev Tools": Wrench,
};

export function CategoryIcon({ category, className }: { category: Category; className?: string }) {
  const Icon = ICONS[category];
  return <Icon className={className} aria-hidden />;
}

export function CategoryChip({ category, className }: { category: Category; className?: string }) {
  const meta = CATEGORY_META[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]",
        meta.chip,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} aria-hidden />
      {category}
    </span>
  );
}
