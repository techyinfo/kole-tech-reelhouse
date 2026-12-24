import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Youtube } from "lucide-react";

import { AccountControl } from "./account-control";
import { CHANNEL } from "@/data/channel";
import { cn } from "@/lib/utils";

const linkClass =
  "rounded-full px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-foreground bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link to="/" className="flex items-baseline gap-0.5 rounded-full border-2 border-foreground bg-primary px-4 py-1.5 shadow-pop-sm" onClick={() => setOpen(false)}>
          <span className="font-display text-lg font-extrabold tracking-tight text-primary-foreground">
            TechElodeon
          </span>
          <span className="animate-blink font-display text-lg font-extrabold text-primary-foreground">.</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:gap-2 md:flex">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }}
            className={linkClass}
          >
            Home
          </Link>
          <Link to="/videos" activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }} className={linkClass}>
            Videos
          </Link>
          <Link to="/news" className={linkClass}>Tech news</Link>
          <Link to="/games" activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }} className={linkClass}>Games</Link>
          <Link to="/ai" className={linkClass} onClick={() => setOpen(false)}>AI helper</Link>
          <AccountControl />
          <Link to="/about" activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }} className={linkClass}>
            About
          </Link>
          <a
            href={CHANNEL.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-4 py-2 text-sm font-bold text-background transition-transform hover:-translate-y-0.5"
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
          className="rounded-full border-2 border-foreground bg-card p-2 text-foreground shadow-pop-sm md:hidden"
        >
          {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        </button>
      </div>

      {open ? (
        <nav className="flex flex-col items-start gap-1 border-t-2 border-foreground px-6 py-4 md:hidden">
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
            className="mt-2 inline-flex items-center justify-center gap-2 self-stretch rounded-full border-2 border-foreground bg-foreground px-4 py-2 text-sm font-bold text-background"
          >
            <Youtube className="h-3.5 w-3.5" aria-hidden />
            Subscribe
          </a>
        </nav>
      ) : null}
    </header>
  );
}
