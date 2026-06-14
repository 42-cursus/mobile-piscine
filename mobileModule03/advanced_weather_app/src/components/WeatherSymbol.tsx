import { SymbolView } from "expo-symbols";
import { colors } from "@/constants/theme";

type WeatherIconEntry = {
  ios: string;
  android: string;
};

const weatherIcons: Record<number, WeatherIconEntry> = {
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

const SUNNY_CODES = new Set([0, 1, 2]);
const CLOUDY_CODES = new Set([3, 45, 48]);
const RAIN_CODES = new Set([
  51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82,
]);
const SNOW_CODES = new Set([71, 73, 75, 77, 85, 86]);
const STORM_CODES = new Set([95, 96, 99]);

function weatherIconName(code: number) {
  return (
    weatherIcons[code] ?? {
      ios: "cloud",
      android: "cloud",
    }
  );
}

function getWeatherSymbolColor(code: number, isNight = false) {
  if (isNight) return colors.weatherNight;
  if (SUNNY_CODES.has(code)) return colors.weatherSun;
  if (STORM_CODES.has(code)) return colors.weatherStorm;
  if (SNOW_CODES.has(code)) return colors.weatherSnow;
  if (RAIN_CODES.has(code)) return colors.weatherRain;
  if (CLOUDY_CODES.has(code)) return colors.weatherCloud;
  return colors.weatherCloud;
}

interface Props {
  code: number;
  size?: number;
  tintColor?: string;
  isNight?: boolean;
}

export default function WeatherSymbol({
  code,
  size = 35,
  tintColor,
  isNight = false,
}: Props) {
  const icon = weatherIconName(code);
  const resolvedTint = tintColor ?? getWeatherSymbolColor(code, isNight);

  return (
    <SymbolView
      name={
        {
          ios: icon.ios,
          android: icon.android,
          web: icon.android,
        } as any
      }
      tintColor={resolvedTint}
      size={size}
    />
  );
}
