export const colors = {
  background: "#141414",
  backgroundLight: "#333333",
  backgroundDark: "#070707",

  primary: "#ff8c61",

  display: "#141414",
  number: "#333333",
  function: "#a5a5a5",
  text: "#ffffff",
  textDark: "#000000",
  textMuted: "#888888",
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
  small: 16,
  medium: 24,
  large: 32,
  xlarge: 48,
  xxlarge: 64,
} as const;

export const WeatherDefaults = {
  swipeThreshold: 50,
  searchBarHeight: 44,
} as const;
