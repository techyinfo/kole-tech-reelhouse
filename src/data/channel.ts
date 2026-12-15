export const CHANNEL = {
  name: "TechElodeon",
  handle: "@techelodeon",
  tagline: "Tech, nothing else.",
  blurb:
    "Home lab builds, local AI, networking, security and dev tools — explained properly, with no lifestyle filler.",
  url: "https://www.youtube.com/@techelodeon",
  subscribeUrl: "https://www.youtube.com/@techelodeon?sub_confirmation=1",
  email: "hello@techelodeon.dev",
  schedule: "Follow the latest on YouTube",
} as const;

export const CATEGORIES = [
  "Hardware",
  "Software",
  "AI",
  "Networking",
  "Security",
  "Dev Tools",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_META: Record<Category, { cssVar: string; chip: string; dot: string }> = {
  Hardware: {
    cssVar: "var(--cat-hardware)",
    chip: "border-cat-hardware/40 text-cat-hardware",
    dot: "bg-cat-hardware",
  },
  Software: {
    cssVar: "var(--cat-software)",
    chip: "border-cat-software/40 text-cat-software",
    dot: "bg-cat-software",
  },
  AI: {
    cssVar: "var(--cat-ai)",
    chip: "border-cat-ai/40 text-cat-ai",
    dot: "bg-cat-ai",
  },
  Networking: {
    cssVar: "var(--cat-networking)",
    chip: "border-cat-networking/40 text-cat-networking",
    dot: "bg-cat-networking",
  },
  Security: {
    cssVar: "var(--cat-security)",
    chip: "border-cat-security/40 text-cat-security",
    dot: "bg-cat-security",
  },
  "Dev Tools": {
    cssVar: "var(--cat-devtools)",
    chip: "border-cat-devtools/40 text-cat-devtools",
    dot: "bg-cat-devtools",
  },
};

export type Video = {
  id: string;
  title: string;
  description: string;
  category?: Category;
  published: string;
  views: string | null;
  thumbnail: string;
};

export function videoSearch(category: Category | "All"): { category?: Category } {
  return category === "All" ? {} : { category };
}
