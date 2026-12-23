import { describe, expect, it } from "bun:test";

import { bestMoves, binaryValue, matchingCards, shuffledDeck, TECH_PAIRS } from "./games";

describe("phone tech games", () => {
  it("deals exactly two cards for every tech pair", () => {
    const deck = shuffledDeck(() => 0.3);
    expect(deck).toHaveLength(12);
    for (const symbol of TECH_PAIRS) expect(deck.filter((card) => card === symbol)).toHaveLength(2);
  });
  it("matches only two different cards with the same marking", () => {
    expect(matchingCards(["CPU", "CPU", "RAM"], 0, 1)).toBe(true);
    expect(matchingCards(["CPU", "CPU", "RAM"], 0, 2)).toBe(false);
    expect(matchingCards(["CPU"], 0, 0)).toBe(false);
  });
  it("adds only the bits that are on", () => {
    expect(binaryValue([false, false, false, false, true, true, false, true])).toBe(13);
    expect(binaryValue(Array(8).fill(true))).toBe(255);
  });
  it("keeps the fewest moves as the best score", () => {
    expect(bestMoves(null, 14)).toBe(14);
    expect(bestMoves(9, 14)).toBe(9);
    expect(bestMoves(9, 7)).toBe(7);
  });
});