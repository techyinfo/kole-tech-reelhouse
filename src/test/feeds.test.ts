import { describe, expect, it } from "vitest";
import { parseYouTubeFeed, parseNewsFeed } from "@/lib/feeds";
const upload = (views = '<media:statistics views="12345"/>') => `<feed><id>yt:channel:test</id><entry><yt:videoId>abcdefghijk</yt:videoId><title>Real &amp; useful tech</title><published>2026-12-01T10:00:00Z</published><media:group><media:description>A real description</media:description><media:community>${views}</media:community></media:group></entry></feed>`;
describe("Real YouTube metadata", () => {
  it("preserves the title, date and exact published view count", () => {
    expect(parseYouTubeFeed(upload())[0]).toMatchObject({ id: "abcdefghijk", title: "Real & useful tech", published: "2026-12-01T10:00:00Z", views: "12345" });
  });
  it("does not invent view counts when YouTube omits them", () => { expect(parseYouTubeFeed(upload(""))[0]?.views).toBeNull(); });
  it("preserves a genuine zero view count", () => { expect(parseYouTubeFeed(upload('<media:statistics views="0"/>'))[0]?.views).toBe("0"); });
  it("does not replace an empty channel with fake uploads", () => { expect(parseYouTubeFeed('<feed><id>yt:channel:test</id></feed>')).toEqual([]); });
  it("rejects invalid upstream content", () => { expect(() => parseYouTubeFeed('<html>blocked</html>')).toThrow(); });
});
describe("Original tech news sources", () => {
  it("includes more than twelve real headlines but bounds the list at thirty, newest first", () => {
    const entries = Array.from({ length: 35 }, (_, i) => `<item><title>Story ${i}</title><link>https://www.engadget.com/story-${i}</link><pubDate>${new Date(Date.UTC(2026, 11, 1, i)).toUTCString()}</pubDate></item>`).join("");
    const stories = parseNewsFeed(`<rss><channel><title>Engadget</title>${entries}</channel></rss>`);
    expect(stories).toHaveLength(30);
    expect(stories[0]?.title).toBe("Story 34");
    expect(stories[29]?.title).toBe("Story 5");
  });
  it("keeps genuine Engadget headlines and rejects unsafe article links", () => {
    const item = (url: string) => `<item><title>New chip announced</title><link>${url}</link><pubDate>Tue, 15 Dec 2026 10:00:00 GMT</pubDate></item>`;
    expect(parseNewsFeed(`<rss><channel><title>Engadget</title>${item("https://www.engadget.com/new-chip")}${item("javascript:alert(1)")}</channel></rss>`)).toEqual([{ id: "https://www.engadget.com/new-chip", title: "New chip announced", url: "https://www.engadget.com/new-chip", published: "Tue, 15 Dec 2026 10:00:00 GMT" }]);
  });
});
