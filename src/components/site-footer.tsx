import { Link } from "@tanstack/react-router";
import { Mail, Youtube } from "lucide-react";

import { CATEGORIES, CHANNEL } from "@/data/channel";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-foreground bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <span className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            Tech<span className="text-primary">Elodeon</span>
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {CHANNEL.blurb}
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            {CHANNEL.schedule}
          </p>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Topics
          </h2>
          <ul className="mt-4 space-y-2">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  to="/videos"
                  search={{ category }}
                  className="text-sm text-foreground transition-colors hover:text-primary"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Elsewhere
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={CHANNEL.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
              >
                <Youtube className="h-3.5 w-3.5" aria-hidden />
                {CHANNEL.handle}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CHANNEL.email}`}
                className="inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                {CHANNEL.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-5 font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} {CHANNEL.name} · {CHANNEL.tagline}
        </p>
      </div>
    </footer>
  );
}
