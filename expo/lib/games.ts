// Same rules as the website's games (src/lib/games.ts); keep the two in step.
export const TECH_PAIRS = ["CPU", "RAM", "SSD", "USB", "GPU", "LAN"];

export function shuffledDeck(random: () => number = Math.random) {
  const deck = [...TECH_PAIRS, ...TECH_PAIRS];
  for (let index = deck.length - 1; index > 0; index--) {
    const target = Math.floor(random() * (index + 1));
    const current = deck[index];
    const other = deck[target];
    if (current !== undefined && other !== undefined) {
      deck[index] = other;
      deck[target] = current;
    }
  }
  return deck;
}

export function matchingCards(deck: string[], first: number, second: number) {
  return first !== second && deck[first] !== undefined && deck[first] === deck[second];
}

export const BIT_VALUES = [128, 64, 32, 16, 8, 4, 2, 1];
export function binaryValue(bits: boolean[]) {
  return BIT_VALUES.reduce((sum, value, index) => sum + (bits[index] ? value : 0), 0);
}

export const BINARY_TARGETS = [13, 42, 99, 170, 255];

/** The fewest moves so far; a first finished game always sets it. */
export function bestMoves(previous: number | null, moves: number) {
  return previous === null ? moves : Math.min(previous, moves);
}