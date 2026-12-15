import { describe, expect, it } from "vitest";
import { cleanCitations, sendChatSchema, sourcePart, messageText } from "@/lib/chat";
describe("TechElodeon AI chat rules", () => {
  it("requires a specific chat and a real question", () => {
    expect(
      sendChatSchema.safeParse({
        threadId: "not-a-chat",
        requestId: "bad",
        text: " ",
        webSearch: true,
      }).success,
    ).toBe(false);
  });
  it("keeps sources to safe HTTPS links", () => {
    expect(sourcePart("javascript:alert(1)", "Unsafe", "1")).toBeNull();
    expect(sourcePart("https://docs.godotengine.org/", "Godot", "2")?.url).toBe(
      "https://docs.godotengine.org/",
    );
  });
  it("uses message text rather than tool data as conversation context", () => {
    expect(
      messageText({
        id: "1",
        role: "assistant",
        parts: [
          { type: "text", text: "Make a scene." },
          { type: "data-search", data: { status: "completed" } },
        ],
      }),
    ).toBe("Make a scene.");
  });
  it("removes internal citation markers while retaining the actual answer", () => {
    expect(cleanCitations("Use Godot.\uE200cite\uE202turn0search1\uE201")).toBe("Use Godot.");
  });
});
