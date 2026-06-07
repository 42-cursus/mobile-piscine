/**
 * Calculator theme constants
 * Defines colors, spacing, and font sizes for the calculator app
 */

export const Colors = {
  background: "#000000",
  display: "#000000",
  number: "#333333",
  function: "#a5a5a5",
  operator: "#ff9f0a",
  text: "#ffffff",
  textDark: "#000000",
  textMuted: "#888888",
} as const;

export const Spacing = {
  small: 8,
  medium: 16,
  large: 24,
} as const;

export const FontSizes = {
  small: 16,
  medium: 24,
  large: 32,
  xlarge: 48,
  xxlarge: 64,
} as const;

export const CalculatorDefaults = {
  columns: 4,
  gap: Spacing.small,
  buttonHeightPortrait: 80,
  buttonHeightLandscape: 46,
  borderRadiusPortrait: 40,
  borderRadiusLandscape: 8,
} as const;

export type ColorKey = keyof typeof Colors;
export type SpacingKey = keyof typeof Spacing;
export type FontSizeKey = keyof typeof FontSizes;
