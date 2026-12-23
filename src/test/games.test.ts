import { describe, expect, it } from "vitest";
import { binaryValue, matchingCards, shuffledDeck, TECH_PAIRS } from "@/lib/games";

describe("tech games", () => {
  it("provides exactly two cards for every tech pair", () => {
    const deck = shuffledDeck(() => 0.5);
    expect(deck).toHaveLength(12);
    for (const symbol of TECH_PAIRS) expect(deck.filter((card) => card === symbol)).toHaveLength(2);
  });
  it("matches only two distinct existing cards with the same symbol", () => {
    expect(matchingCards(["CPU", "CPU", "RAM"], 0, 1)).toBe(true);
    expect(matchingCards(["CPU", "CPU", "RAM"], 0, 2)).toBe(false);
    expect(matchingCards(["CPU"], 0, 0)).toBe(false);
    expect(matchingCards([], 1, 2)).toBe(false);
  });
  it("adds only enabled binary values", () => {
    expect(binaryValue([false, false, false, false, true, true, false, true])).toBe(13);
    expect(binaryValue(Array(8).fill(true))).toBe(255);
    expect(binaryValue(Array(8).fill(false))).toBe(0);
  });
});