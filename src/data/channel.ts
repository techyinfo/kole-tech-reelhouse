export const CHANNEL = {
  name: "TechElodeon",
  handle: "@techelodeon",
  tagline: "Tech, nothing else.",
  blurb:
    "Home lab builds, local AI, networking, security and dev tools — explained properly, with no lifestyle filler.",
  url: "https://www.youtube.com/@techelodeon",
  subscribeUrl: "https://www.youtube.com/@techelodeon?sub_confirmation=1",
  email: "hello@techelodeon.dev",
  schedule: "New upload every Saturday, 09:00",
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
  category: Category;
  duration: string;
  published: string;
  views: string;
  series: string;
};

export const VIDEOS: Video[] = [
  {
    id: "home-lab-mini-pc",
    title: "I Built a Home Lab on a $180 Mini PC",
    description:
      "The whole rack fits on a shelf: Proxmox, four VMs, and a backup target that actually works.",
    category: "Hardware",
    duration: "18:42",
    published: "2026-12-02",
    views: "41K",
    series: "Home Lab",
  },
  {
    id: "proxmox-9-setup",
    title: "Proxmox 9: The Only Setup Guide You Need",
    description: "From ISO to a working cluster, including the networking mistakes I made first.",
    category: "Software",
    duration: "32:10",
    published: "2026-11-24",
    views: "88K",
    series: "Home Lab",
  },
  {
    id: "7b-on-2019-laptop",
    title: "Running a 7B Model on a 2019 Laptop",
    description:
      "Quantisation, context length, and the honest speed numbers nobody puts in the title.",
    category: "AI",
    duration: "14:05",
    published: "2026-11-17",
    views: "63K",
    series: "Local AI",
  },
  {
    id: "wifi-is-slow",
    title: "Why Your Wi-Fi Is Slow (and the Fix)",
    description: "Channel width, DFS, and the one setting that fixed my own dead corner.",
    category: "Networking",
    duration: "11:28",
    published: "2026-11-09",
    views: "120K",
    series: "Network Basics",
  },
  {
    id: "router-locked-30-days",
    title: "I Locked Down a Router for 30 Days",
    description: "No port forwards, no UPnP, no cloud console. Here is what broke and what did not.",
    category: "Security",
    duration: "21:37",
    published: "2026-10-30",
    views: "37K",
    series: "Hardcore Security",
  },
  {
    id: "neovim-2026",
    title: "Neovim in 2026: Still Worth It?",
    description:
      "A month on Lua config versus a month on a normal editor, with the real trade-offs.",
    category: "Dev Tools",
    duration: "16:52",
    published: "2026-10-21",
    views: "52K",
    series: "Editor Wars",
  },
  {
    id: "nvme-gen5-thermals",
    title: "The Truth About NVMe Gen5 Thermals",
    description: "Five heatsinks, one thermal camera, and a throttle that only shows up under load.",
    category: "Hardware",
    duration: "12:19",
    published: "2026-10-12",
    views: "29K",
    series: "Benchmarks",
  },
  {
    id: "docker-compose-5-services",
    title: "Docker Compose for a 5-Service Stack",
    description: "Networking, volumes, secrets, and healthchecks that do not lie to you.",
    category: "Software",
    duration: "26:44",
    published: "2026-10-03",
    views: "74K",
    series: "Home Lab",
  },
  {
    id: "fine-tune-no-gpu",
    title: "Fine-Tuning Without a GPU",
    description: "LoRA on CPU-only hardware, and when the result is genuinely worth the wait.",
    category: "AI",
    duration: "19:11",
    published: "2026-09-25",
    views: "45K",
    series: "Local AI",
  },
  {
    id: "vlans-in-9-minutes",
    title: "VLANs Explained in 9 Minutes",
    description: "Tags, trunks, and a flat network you can actually migrate off of.",
    category: "Networking",
    duration: "9:04",
    published: "2026-09-16",
    views: "96K",
    series: "Network Basics",
  },
  {
    id: "password-managers",
    title: "Password Managers: What Actually Matters",
    description: "Sync model, breach response, and the recovery flow you will need at 2am.",
    category: "Security",
    duration: "13:36",
    published: "2026-09-08",
    views: "33K",
    series: "Hardcore Security",
  },
  {
    id: "terminal-line-by-line",
    title: "My Terminal Setup, Line by Line",
    description: "Prompt, multiplexer, keybinds, and the three plugins I kept after the purge.",
    category: "Dev Tools",
    duration: "22:03",
    published: "2026-08-29",
    views: "58K",
    series: "Editor Wars",
  },
];

export type Series = {
  name: string;
  episodes: number;
  blurb: string;
  category: Category;
};

export const SERIES: Series[] = [
  {
    name: "Home Lab",
    episodes: 14,
    blurb: "Zero to a rack you are not embarrassed to show: hardware, hypervisor, services, backups.",
    category: "Hardware",
  },
  {
    name: "Local AI",
    episodes: 9,
    blurb: "Run models on hardware you already own, with measured speeds instead of hype.",
    category: "AI",
  },
  {
    name: "Network Basics",
    episodes: 12,
    blurb: "Modem to mesh: addressing, VLANs, Wi-Fi tuning, and how to prove it works.",
    category: "Networking",
  },
  {
    name: "Hardcore Security",
    episodes: 8,
    blurb:
      "Lock down the router, the laptop, and the accounts — without making your own life impossible.",
    category: "Security",
  },
];

export const LATEST_VIDEOS = VIDEOS.slice(0, 6);

export const EPISODE_TOTAL = SERIES.reduce((total, series) => total + series.episodes, 0);

export function countFor(category: Category): number {
  return VIDEOS.filter((video) => video.category === category).length;
}

/**
 * Search params for the /videos route. Returns an empty object for "All" so the
 * optional `category` key is omitted rather than set to undefined.
 */
export function videoSearch(category: Category | "All"): { category?: Category } {
  return category === "All" ? {} : { category };
}
