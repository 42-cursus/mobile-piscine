// export const colors = {
//   background: "#141414",
//   backgroundLight: "#333333",
//   backgroundDark: "#070707",
//   border: "#a5a5a530",
//
//   primary: "#ff8c61",
//
//   function: "#a5a5a5",
//   text: "#ffffff",
//   textMuted: "#888888",
// } as const;

export const colors = {
  background: "#ffffff",
  backgroundLight: "#f5f5f5",
  backgroundDark: "#e8e8e8",
  border: "#d0d0d080",

  primary: "#ff8c61",

  function: "#d0d0d0",
  text: "#3b3b3b",
  textMuted: "#585858",
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 16,
  xlarge: 32,
} as const;

export const FontSizes = {
  xsmall: 12,
  small: 16,
  medium: 24,
  large: 32,
  xlarge: 48,
  xxlarge: 64,
} as const;

export const WeatherDefaults = {
  searchBarHeight: 44,
} as const;

export const WindConfig = {
  calm: 1,
  breezy: 1.3,
  strong: 1.8,
  stormy: 2.5,
  breezyThreshold: 10,
  strongThreshold: 30,
  stormyThreshold: 50,
  cloudSpeedVariation: 0.2,
} as const;

/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// import "@/global.css";

// import { Platform } from "react-native";

// export const Colors = {
//   light: {
//     text: "#000000",
//     background: "#ffffff",
//     backgroundElement: "#F0F0F3",
//     backgroundSelected: "#E0E1E6",
//     textSecondary: "#60646C",
//   },
//   dark: {
//     text: "#ffffff",
//     background: "#000000",
//     backgroundElement: "#212225",
//     backgroundSelected: "#2E3135",
//     textSecondary: "#B0B4BA",
//   },
// } as const;

// export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// export const Fonts = Platform.select({
//   ios: {
//     /** iOS `UIFontDescriptorSystemDesignDefault` */
//     sans: "system-ui",
//     /** iOS `UIFontDescriptorSystemDesignSerif` */
//     serif: "ui-serif",
//     /** iOS `UIFontDescriptorSystemDesignRounded` */
//     rounded: "ui-rounded",
//     /** iOS `UIFontDescriptorSystemDesignMonospaced` */
//     mono: "ui-monospace",
//   },
//   default: {
//     sans: "normal",
//     serif: "serif",
//     rounded: "normal",
//     mono: "monospace",
//   },
//   web: {
//     sans: "var(--font-display)",
//     serif: "var(--font-serif)",
//     rounded: "var(--font-rounded)",
//     mono: "var(--font-mono)",
//   },
// });

// export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
// export const MaxContentWidth = 800;
