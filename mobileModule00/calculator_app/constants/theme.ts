/**
 * Below are the colors that are used in the app. The colours are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const light = {
  backgroundDark: "hsl(0 0% 90%)",
  background: "hsl(0 0% 95%)",
  backgroundLight: "hsl(0 0% 100%)",
  primary: "hsl(19.78 72% 62%)",
  primaryMuted: "hsl(19.78 58% 72%)",
  text: "hsl(0 0% 5%)",
  textMuted: "hsl(0 0% 30%)",
  border: "hsl(0 0% 95%)",
  highlight: "hsl(0 0% 100%)",
  gradientFrom: "hsl(0 0% 95% / 0.95)",
  gradientTo: "hsl(0 0% 100%)",
  gradientHoverFrom: "hsl(0 0% 95%)",
  gradientHoverTo: "hsl(0 0% 100%)",
  success: "hsl(141 79% 73%)",
  warning: "hsl(43 96% 64%)",
  danger: "hsl(353 96% 82%)",
  info: "hsl(199 89% 73%)",
};

const dark = {
  backgroundDark: "hsl(0 0% 0%)",
  background: "hsl(0 0% 5%)",
  backgroundLight: "hsl(0 0% 10%)",
  primary: "hsl(19.78, 74.86%, 71.43%)",
  primaryMuted: "hsl(19.78, 48%, 58%)",
  text: "hsl(0 0% 95%)",
  textMuted: "hsl(0 0% 70%)",
  border: "hsl(0 0% 30%)",
  highlight: "hsl(0 0% 60%)",
  gradientFrom: "hsl(0 0% 5% / 0.95)",
  gradientTo: "hsl(0 0% 10%)",
  gradientHoverFrom: "hsl(0 0% 5%)",
  gradientHoverTo: "hsl(0 0% 10%)",
  success: "hsl(141 79% 73%)",
  warning: "hsl(43 96% 64%)",
  danger: "hsl(353 96% 82%)",
  info: "hsl(199 89% 73%)",
};

export const Colors = {
  light,
  dark,
  ...dark,
};

export const COLORS = Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
