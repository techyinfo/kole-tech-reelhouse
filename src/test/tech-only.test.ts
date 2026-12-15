import { describe, expect, it } from "vitest";

import { CATEGORIES, CHANNEL } from "@/data/channel";

// The channel's one hard rule: tech only. Every published video has to sit in a
// tech category, and nothing off-topic is allowed to slip into the library.
describe("TechElodeon channel rules", () => {
  it("keeps the topic index limited to technology", () => {
    expect(CATEGORIES).toEqual(["Hardware", "Software", "AI", "Networking", "Security", "Dev Tools"]);
  });

  it("points the channel links at the real TechElodeon channel", () => {
    expect(CHANNEL.url).toBe("https://www.youtube.com/@techelodeon");
    expect(CHANNEL.subscribeUrl).toBe("https://www.youtube.com/@techelodeon?sub_confirmation=1");
  });
});
