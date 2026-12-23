import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Pressable, Text as RNText, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { bestMoves, matchingCards, shuffledDeck } from "@/lib/games";
import { success, tick } from "@/lib/haptics";
import { fonts } from "@/lib/theme";
import { cn } from "@/lib/utils";

const BEST_KEY = "tech-match-best";
const ROWS = [0, 1, 2];
const COLUMNS = [0, 1, 2, 3];

export function TechMatch() {
  const [deck, setDeck] = useState(() => shuffledDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const solved = matched.length === deck.length;
  const mismatch = flipped.length === 2;

  useEffect(() => {
    AsyncStorage.getItem(BEST_KEY)
      .then((stored) => {
        const value = stored === null ? NaN : Number(stored);
        if (Number.isInteger(value) && value > 0) setBest(value);
      })
      .catch(() => {});
  }, []);

  function flip(index: number) {
    if (matched.includes(index) || (flipped.includes(index) && !mismatch)) return;
    tick();
    // After a miss, the next tap turns the two cards back and starts a new pair.
    if (mismatch) {
      setFlipped(flipped.includes(index) ? [] : [index]);
      return;
    }
    const first = flipped[0];
    if (first === undefined) {
      setFlipped([index]);
      return;
    }
    const nextMoves = moves + 1;
    setMoves(nextMoves);
    if (!matchingCards(deck, first, index)) {
      setFlipped([first, index]);
      return;
    }
    const nextMatched = [...matched, first, index];
    setMatched(nextMatched);
    setFlipped([]);
    if (nextMatched.length === deck.length) {
      success();
      const nextBest = bestMoves(best, nextMoves);
      setBest(nextBest);
      AsyncStorage.setItem(BEST_KEY, String(nextBest)).catch(() => {});
    }
  }

  function restart() {
    setDeck(shuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  const status = solved
    ? `Solved in ${moves} moves`
    : mismatch
      ? "Not a match. Tap another chip."
      : flipped.length === 1
        ? "Now find its twin."
        : "Flip two chips to find a pair.";

  return (
    <View>
      <View className="flex-row items-baseline justify-between">
        <RNText style={{ fontFamily: fonts.display, fontSize: 34, lineHeight: 41 }} className="text-foreground">
          Tech Match
        </RNText>
        <Text className="text-[15px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
          {matched.length / 2} of 6 pairs
        </Text>
      </View>
      <Text accessibilityLiveRegion="polite" className="mt-inline text-[15px] text-muted-foreground">
        {status}
      </Text>

      <View className="mt-inset gap-stack">
        {ROWS.map((row) => (
          <View key={row} className="flex-row gap-stack">
            {COLUMNS.map((column) => {
              const index = row * 4 + column;
              const card = deck[index] ?? "";
              const isMatched = matched.includes(index);
              const shown = isMatched || flipped.includes(index);
              return (
                <Pressable
                  key={index}
                  accessibilityRole="button"
                  accessibilityLabel={`Chip ${index + 1}, ${shown ? card : "hidden"}`}
                  accessibilityState={{ disabled: isMatched }}
                  disabled={isMatched}
                  onPress={() => flip(index)}
                  style={{ aspectRatio: 1 }}
                  className={cn(
                    "flex-1 items-center justify-center rounded-control active:opacity-80",
                    isMatched
                      ? "bg-primary/15"
                      : shown
                        ? "bg-primary"
                        : "border-hairline border-foreground/10 bg-foreground dark:border-white/10 dark:bg-card",
                  )}
                >
                  {shown ? (
                    <RNText
                      style={{ fontFamily: fonts.chip, fontSize: 17, lineHeight: 22 }}
                      className={isMatched ? "text-primary" : "text-primary-foreground"}
                    >
                      {card}
                    </RNText>
                  ) : (
                    // Pin-1 dot, as on a chip's body.
                    <View className="absolute left-[10px] top-[10px] h-[8px] w-[8px] rounded-full bg-background/40 dark:bg-foreground/30" />
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <View className="mt-inset min-h-[44px] flex-row items-center justify-between gap-item">
        <Text className="flex-1 text-[15px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
          {moves} {moves === 1 ? "move" : "moves"}
          {best === null ? "" : `  ·  Best ${best}`}
        </Text>
        <Button variant={solved ? "default" : "tinted"} onPress={restart}>
          {solved ? "Play again" : "Shuffle"}
        </Button>
      </View>
    </View>
  );
}