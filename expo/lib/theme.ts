import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
// Idea: a pocket bench of chips to flip. Display type is Fraunces; chip markings are JetBrains Mono.
export const fonts = { display: "Fraunces_600SemiBold", chip: "JetBrainsMono_600SemiBold" } as const;

export const palette = {
  light: {
    background: "#ffffff", foreground: "#181a21", card: "#f4f4f6", cardForeground: "#181a21",
    primary: "#c8361b", primaryForeground: "#ffffff", secondary: "#ededf0", secondaryForeground: "#181a21",
    muted: "#ededf0", mutedForeground: "#5c5e68", destructive: "#b00020", destructiveForeground: "#ffffff",
    border: "#e4e4e8", input: "#ededf0",
  },
  dark: {
    background: "#0e0f12", foreground: "#f5f4f0", card: "#1b1d22", cardForeground: "#f5f4f0",
    primary: "#f0603f", primaryForeground: "#1a0a06", secondary: "#26282f", secondaryForeground: "#f5f4f0",
    muted: "#26282f", mutedForeground: "#a0a2ac", destructive: "#ff6361", destructiveForeground: "#1a0a06",
    border: "#30323a", input: "#26282f",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
