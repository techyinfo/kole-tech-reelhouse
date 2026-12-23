import { useState } from "react";
import { Pressable, Text as RNText, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { BINARY_TARGETS, BIT_VALUES, binaryValue } from "@/lib/games";
import { success, tick } from "@/lib/haptics";
import { fonts } from "@/lib/theme";
import { cn } from "@/lib/utils";

const NO_BITS = Array<boolean>(8).fill(false);
const ROWS = [BIT_VALUES.slice(0, 4), BIT_VALUES.slice(4)];

export function BinaryBuilder() {
  const [bits, setBits] = useState(NO_BITS);
  const [level, setLevel] = useState(0);
  const done = level >= BINARY_TARGETS.length;
  const target = BINARY_TARGETS[level] ?? 0;
  const total = binaryValue(bits);
  const correct = !done && total === target;

  function toggle(value: number) {
    if (correct) return;
    const index = BIT_VALUES.indexOf(value);
    const next = bits.map((bit, position) => (position === index ? !bit : bit));
    setBits(next);
    if (binaryValue(next) === target) success();
    else tick();
  }

  function advance() {
    setLevel(done ? 0 : level + 1);
    setBits(NO_BITS);
  }

  const status = done
    ? "You built a byte, one bit at a time."
    : correct
      ? `${total} it is. Target ${level + 1} of 5 solved.`
      : total > target
        ? `${total} is too high. Switch a bit off.`
        : `You have ${total}. Switch bits on to reach ${target}.`;

  return (
    <View>
      <View className="flex-row items-baseline justify-between">
        <RNText style={{ fontFamily: fonts.display, fontSize: 34, lineHeight: 41 }} className="text-foreground">
          Binary Builder
        </RNText>
        <Text className="text-[15px] text-muted-foreground">{done ? "5 of 5" : `${level + 1} of 5`}</Text>
      </View>
      <Text accessibilityLiveRegion="polite" className="mt-inline text-[15px] text-muted-foreground">
        {status}
      </Text>

      {done ? (
        <View className="mt-inset rounded-card bg-primary p-margin">
          <RNText style={{ fontFamily: fonts.display, fontSize: 28, lineHeight: 34 }} className="text-primary-foreground">
            All five targets solved
          </RNText>
          <RNText style={{ fontFamily: fonts.chip, fontSize: 17, lineHeight: 22 }} className="mt-stack text-primary-foreground">
            11111111 = 255
          </RNText>
        </View>
      ) : (
        <>
          <View className="mt-inset flex-row items-baseline gap-stack">
            <RNText
              style={{ fontFamily: fonts.display, fontSize: 72, lineHeight: 84, fontVariant: ["tabular-nums"] }}
              className={correct ? "text-primary" : "text-foreground"}
            >
              {target}
            </RNText>
            <Text className="text-[15px] text-muted-foreground">target</Text>
          </View>
          <View className="mt-item gap-stack">
            {ROWS.map((row) => (
              <View key={row[0]} className="flex-row gap-stack">
                {row.map((value) => {
                  const on = bits[BIT_VALUES.indexOf(value)] ?? false;
                  return (
                    <Pressable
                      key={value}
                      accessibilityRole="switch"
                      accessibilityLabel={`Bit worth ${value}`}
                      accessibilityState={{ checked: on }}
                      onPress={() => toggle(value)}
                      className={cn(
                        "min-h-[76px] flex-1 items-center justify-center rounded-control active:opacity-80",
                        on ? "bg-primary" : "bg-secondary",
                      )}
                    >
                      <RNText
                        style={{ fontFamily: fonts.chip, fontSize: 28, lineHeight: 34 }}
                        className={on ? "text-primary-foreground" : "text-foreground"}
                      >
                        {on ? "1" : "0"}
                      </RNText>
                      <RNText
                        style={{ fontFamily: fonts.chip, fontSize: 13, lineHeight: 18 }}
                        className={on ? "text-primary-foreground" : "text-muted-foreground"}
                      >
                        {value}
                      </RNText>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </>
      )}

      <View className="mt-inset min-h-[44px] flex-row items-center justify-end gap-item">
        {done || correct ? (
          <Button onPress={advance}>{done ? "Play again" : level === 4 ? "Finish" : "Next target"}</Button>
        ) : (
          <Button variant="tinted" onPress={() => setBits(NO_BITS)}>
            Clear bits
          </Button>
        )}
      </View>
    </View>
  );
}