import { parseYouTubeFeed, parseNewsFeed, type UploadFeed, type NewsFeed } from "./feeds";

async function readFeed(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10000), headers: { Accept: "application/rss+xml, application/atom+xml, application/xml" } });
  if (!response.ok) throw new Error(`Feed request failed: ${response.status}`);
  const xml = await response.text();
  if (xml.length > 2_000_000) throw new Error("Feed too large");
  return xml;
}
export async function readUploads(): Promise<UploadFeed> {
  try {
    const xml = await readFeed("https://www.youtube.com/feeds/videos.xml?channel_id=UCbCh1nsJzsN-Ny5OuQFKcBw");
    return { videos: parseYouTubeFeed(xml), error: null, checkedAt: new Date().toISOString() };
  } catch (error) {
    console.error("YouTube feed unavailable", error);
    return { videos: [], error: "YouTube uploads are temporarily unavailable. Please try again or visit the channel.", checkedAt: new Date().toISOString() };
  }
}
export async function readNews(): Promise<NewsFeed> {
  try { return { stories: parseNewsFeed(await readFeed("https://www.engadget.com/rss.xml")), error: null }; }
  catch (error) {
    console.error("Technology news feed unavailable", error);
    return { stories: [], error: "Tech headlines are temporarily unavailable. Please try again." };
  }
}
