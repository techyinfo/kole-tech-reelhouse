import { XMLParser, XMLValidator } from "fast-xml-parser";
import type { Video } from "@/data/channel";

export type NewsStory = { id: string; title: string; url: string; published: string };
export type UploadFeed = { videos: Video[]; error: string | null; checkedAt: string };
export type NewsFeed = { stories: NewsStory[]; error: string | null };

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" ? value as Record<string, unknown> : {};
}
function text(value: unknown): string { return typeof value === "string" ? value : ""; }
function items(value: unknown): unknown[] { return value == null ? [] : Array.isArray(value) ? value : [value]; }
function parse(xml: string): Record<string, unknown> {
  if (XMLValidator.validate(xml) !== true || /<!DOCTYPE/i.test(xml)) throw new Error("Invalid feed");
  return record(new XMLParser({ ignoreAttributes: false, parseTagValue: false, processEntities: true }).parse(xml));
}
export function parseYouTubeFeed(xml: string): Video[] {
  const feed = record(parse(xml)["feed"]);
  if (!text(feed["id"]).startsWith("yt:channel:")) throw new Error("Invalid YouTube feed");
  return items(feed["entry"]).flatMap((value) => {
    const entry = record(value);
    const id = text(entry["yt:videoId"]);
    const title = text(entry["title"]);
    const published = text(entry["published"]);
    if (!/^[\w-]{11}$/.test(id) || !title || !Number.isFinite(Date.parse(published))) return [];
    const media = record(entry["media:group"]);
    const count = text(record(record(media["media:community"])["media:statistics"])["@_views"]);
    const image = text(record(media["media:thumbnail"])["@_url"]);
    return [{ id, title, description: text(media["media:description"]), published,
      views: /^\d+$/.test(count) ? count : null,
      thumbnail: image.startsWith("https://i.ytimg.com/") ? image : `https://i.ytimg.com/vi/${id}/hqdefault.jpg` }];
  }).sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}
export function parseNewsFeed(xml: string): NewsStory[] {
  const channel = record(record(parse(xml)["rss"])["channel"]);
  if (!text(channel["title"])) throw new Error("Invalid news feed");
  return items(channel["item"]).flatMap((value) => {
    const entry = record(value);
    const title = text(entry["title"]);
    const url = text(entry["link"]);
    const published = text(entry["pubDate"]);
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || !["www.engadget.com", "engadget.com"].includes(parsed.hostname)) return [];
    } catch { return []; }
    if (!title || !Number.isFinite(Date.parse(published))) return [];
    return [{ id: url, title, url, published }];
  }).sort((a, b) => Date.parse(b.published) - Date.parse(a.published)).slice(0, 12);
}
export function formatPublished(value: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}
