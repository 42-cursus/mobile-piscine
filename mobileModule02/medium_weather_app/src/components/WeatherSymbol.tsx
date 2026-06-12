import { SymbolView } from "expo-symbols";
import { colors } from "@/constants/theme";

const weatherIcons: Record<number, { ios: string; android: string }> = {
  0: { ios: "sun.max", android: "sunny" },
  1: { ios: "cloud.sun", android: "partly_cloudy_day" },
  2: { ios: "cloud.sun", android: "partly_cloudy_day" },
  3: { ios: "cloud", android: "cloud" },
  45: { ios: "cloud.fog", android: "foggy" },
  48: { ios: "cloud.fog", android: "foggy" },
  51: { ios: "cloud.drizzle", android: "rainy" },
  53: { ios: "cloud.drizzle", android: "rainy" },
  55: { ios: "cloud.drizzle", android: "rainy" },
  56: { ios: "cloud.sleet", android: "rainy" },
  57: { ios: "cloud.sleet", android: "rainy" },
  61: { ios: "cloud.rain", android: "rainy" },
  63: { ios: "cloud.rain", android: "rainy" },
  65: { ios: "cloud.rain", android: "rainy" },
  66: { ios: "cloud.sleet", android: "rainy" },
  67: { ios: "cloud.sleet", android: "rainy" },
  71: { ios: "snowflake", android: "snowing" },
  73: { ios: "snowflake", android: "snowing" },
  75: { ios: "snowflake", android: "snowing" },
  77: { ios: "snowflake", android: "snowing" },
  80: { ios: "cloud.heavyrain", android: "rainy" },
  81: { ios: "cloud.heavyrain", android: "rainy" },
  82: { ios: "cloud.heavyrain", android: "rainy" },
  85: { ios: "snowflake", android: "snowing" },
  86: { ios: "snowflake", android: "snowing" },
  95: { ios: "cloud.bolt.rain", android: "thunderstorm" },
  96: { ios: "cloud.bolt.rain", android: "thunderstorm" },
  99: { ios: "cloud.bolt.rain", android: "thunderstorm" },
};

function weatherIconName(code: number) {
  return weatherIcons[code] ?? { ios: "cloud", android: "cloud" };
}

interface Props {
  code: number;
  size?: number;
  tintColor?: string;
}

export default function WeatherSymbol({
  code,
  size = 35,
  tintColor = colors.text,
}: Props) {
  const name = weatherIconName(code);
  return (
    <SymbolView
      name={{ ios: name.ios, android: name.android, web: name.android } as any}
      tintColor={tintColor}
      size={size}
    />
  );
}
