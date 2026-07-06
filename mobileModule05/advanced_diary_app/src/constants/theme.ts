import "@/global.css";

import { Platform } from "react-native";

export const colors = {
  accent: "#ff7441",
  accentDark: "#280b00",
  text: "#161a1c",
  textSecondary: "#24292f",

  background: "#e8eff2",
  backgroundLight: "#ffffff",
  backgroundDark: "#bfcacc",
} as const;

export type ThemeColor = keyof typeof colors;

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
  small: 6,
  medium: 10,
  large: 16,
  full: 9999,
} as const;

export const FontSizes = {
  xs: 12,
  small: 14,
  medium: 16,
  large: 20,
  xlarge: 24,
  subtitle: 32,
  title: 48,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
