import { SymbolView } from "expo-symbols";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { Pressable, ScrollView, Text as RNText, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BinaryBuilder } from "@/components/games/BinaryBuilder";
import { TechMatch } from "@/components/games/TechMatch";
import { SegmentedControl } from "@/components/native";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { readable } from "@/lib/layout";
import { SITE_SECTIONS, SITE_URL } from "@/lib/site";
import { symbolProps } from "@/lib/symbols";
import { fonts, space, useThemeColors } from "@/lib/theme";

type Game = "match" | "binary";
const GAMES: { label: string; value: Game }[] = [
  { label: "Tech Match", value: "match" },
  { label: "Binary Builder", value: "binary" },
];

export default function PlayScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const toast = useToast();
  const [game, setGame] = useState<Game>("match");

  function open(path: string, title: string) {
    WebBrowser.openBrowserAsync(SITE_URL + path).catch(() =>
      toast.show({ message: `${title} could not be opened. Check your connection and try again.` }),
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        ...readable,
        paddingTop: insets.top + space.item,
        paddingBottom: insets.bottom + space.group,
        paddingHorizontal: space.margin,
      }}
    >
      <View className="flex-row items-baseline" accessibilityRole="header" accessibilityLabel="TechElodeon">
        <RNText style={{ fontFamily: fonts.display, fontSize: 17, lineHeight: 22 }} className="text-foreground">
          Tech
        </RNText>
        <RNText style={{ fontFamily: fonts.display, fontSize: 17, lineHeight: 22 }} className="text-primary">
          Elodeon.
        </RNText>
      </View>

      <View className="mt-inset">
        <SegmentedControl options={GAMES} value={game} onChange={setGame} />
      </View>

      {/* Both stay mounted so a game in progress is kept while the other is played. */}
      <View className="mt-margin" style={{ display: game === "match" ? "flex" : "none" }}>
        <TechMatch />
      </View>
      <View className="mt-margin" style={{ display: game === "binary" ? "flex" : "none" }}>
        <BinaryBuilder />
      </View>

      <Text className="mt-group text-[13px] font-semibold text-muted-foreground">More from TechElodeon</Text>
      <View className="mt-stack">
        {SITE_SECTIONS.map((section, index) => (
          <Pressable
            key={section.path}
            accessibilityRole="link"
            accessibilityLabel={`${section.title}. ${section.detail}`}
            onPress={() => open(section.path, section.title)}
            className="min-h-[60px] flex-row items-center gap-item active:opacity-60"
          >
            <SymbolView {...symbolProps(section.icon)} size={24} tintColor={colors.primary} />
            <View className={`min-h-[60px] flex-1 flex-row items-center gap-item ${index > 0 ? "border-t-hairline border-border" : ""}`}>
              <View className="flex-1">
                <Text className="text-[17px] text-foreground">{section.title}</Text>
                <Text className="text-[13px] text-muted-foreground">{section.detail}</Text>
              </View>
              <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={colors.mutedForeground} />
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}