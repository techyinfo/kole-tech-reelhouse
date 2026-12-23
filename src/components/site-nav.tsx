import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Youtube } from "lucide-react";

import { AccountControl } from "./account-control";
import { CHANNEL } from "@/data/channel";
import { cn } from "@/lib/utils";

const linkClass =
  "font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-baseline gap-0.5" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            Tech<span className="text-primary">Elodeon</span>
          </span>
          <span className="animate-blink font-mono text-lg text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-3 lg:gap-5 md:flex">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-primary" }}
            className={linkClass}
          >
            Home
          </Link>
          <Link to="/videos" activeProps={{ className: "text-primary" }} className={linkClass}>
            Videos
          </Link>
          <Link to="/news" className={linkClass}>Tech news</Link>
          <Link to="/games" activeProps={{ className: "text-primary" }} className={linkClass}>Games</Link>
          <Link to="/ai" className={linkClass} onClick={() => setOpen(false)}>AI helper</Link>
          <AccountControl />
          <Link to="/about" activeProps={{ className: "text-primary" }} className={linkClass}>
            About
          </Link>
          <a
            href={CHANNEL.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Youtube className="h-3.5 w-3.5" aria-hidden />
            Subscribe
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-sm border border-border p-2 text-foreground md:hidden"
        >
          {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        </button>
      </div>

      {open ? (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className={cn(linkClass, "py-2")}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link to="/videos" className={cn(linkClass, "py-2")} onClick={() => setOpen(false)}>
            Videos
          </Link>
          <Link to="/news" className={cn(linkClass, "py-2")} onClick={() => setOpen(false)}>Tech news</Link>
          <Link to="/games" className={cn(linkClass, "py-2")} onClick={() => setOpen(false)}>Games</Link>
          <Link to="/ai" className={linkClass} onClick={() => setOpen(false)}>AI helper</Link>
          <AccountControl />
          <Link to="/about" className={cn(linkClass, "py-2")} onClick={() => setOpen(false)}>
            About
          </Link>
          <a
            href={CHANNEL.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground"
          >
            <Youtube className="h-3.5 w-3.5" aria-hidden />
            Subscribe
          </a>
        </nav>
      ) : null}
    </header>
  );
}
