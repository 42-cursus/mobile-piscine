export const colors = {
  background: "#ffffff",
  backgroundLight: "#f5f5f5",
  backgroundDark: "#e8e8e8",
  border: "#d0d0d080",

  primary: "#ff8c61",

  function: "#d0d0d0",
  text: "#3b3b3b",
  textMuted: "#585858",

  weatherSun: "#F6C453",
  weatherCloud: "#9AA3AF",
  weatherRain: "#5B8DEF",
  weatherSnow: "#7CC7E8",
  weatherStorm: "#7B6CF6",

  weatherNight: "#A78BFA",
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
