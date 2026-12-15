import { describe, expect, it } from "vitest";

import { CATEGORIES, CHANNEL, SERIES, VIDEOS } from "@/data/channel";

// The channel's one hard rule: tech only. Every published video has to sit in a
// tech category, and nothing off-topic is allowed to slip into the library.
describe("TechElodeon channel rules", () => {
  it("keeps every video inside a tech category", () => {
    expect(VIDEOS.length).toBeGreaterThan(0);

    for (const video of VIDEOS) {
      expect(CATEGORIES).toContain(video.category);
    }
  });

  it("keeps every series inside a tech category", () => {
    for (const series of SERIES) {
      expect(CATEGORIES).toContain(series.category);
    }
  });

  it("points the channel links at the real TechElodeon channel", () => {
    expect(CHANNEL.url).toBe("https://www.youtube.com/@techelodeon");
    expect(CHANNEL.subscribeUrl).toBe("https://www.youtube.com/@techelodeon?sub_confirmation=1");
  });
});
