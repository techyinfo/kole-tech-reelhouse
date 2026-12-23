// The published TechElodeon website; the app opens its sections in the phone's in-app browser.
export const SITE_URL = "https://techelodeon.lovable.app";

export const SITE_SECTIONS = [
  { path: "/videos", title: "Videos", detail: "Latest uploads from the channel", icon: "play.circle" },
  { path: "/news", title: "Tech news", detail: "Today's headlines", icon: "globe" },
  { path: "/ai", title: "AI helper", detail: "Ask about tech and game building", icon: "sparkles" },
  { path: "/auth", title: "Account", detail: "Sign in and settings", icon: "person.circle" },
] as const;