import { SymbolView } from "expo-symbols";
import { colors } from "@/constants/theme";

function weatherIconName(code: number) {
  if (code === 0) return { ios: "sun.max", android: "sunny" } as const;
  if (code <= 3) return { ios: "cloud", android: "partly_cloudy_day" } as const;
  if (code <= 48) return { ios: "cloud.fog", android: "foggy" } as const;
  if (code <= 67) return { ios: "cloud.rain", android: "rainy" } as const;
  if (code <= 77) return { ios: "snowflake", android: "snowing" } as const;
  return { ios: "cloud.bolt.rain", android: "storm" } as const;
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
      name={{ ios: name.ios, android: name.android, web: name.android }}
      tintColor={tintColor}
      size={size}
    />
  );
}
