import { SymbolView } from "expo-symbols";
import { colors } from "@/constants/theme";

type WeatherIconEntry = {
  ios: string;
  android: string;
};

const SUNNY_CODES = new Set([0, 1, 2]);
const CLOUDY_CODES = new Set([3, 45, 48]);
const RAIN_CODES = new Set([
  51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82,
]);
const SNOW_CODES = new Set([71, 73, 75, 77, 85, 86]);
const STORM_CODES = new Set([95, 96, 99]);

function weatherIconName(code: number, isNight = false): WeatherIconEntry {
  switch (code) {
    case 0:
      return isNight
        ? { ios: "moon.stars", android: "bedtime" }
        : { ios: "sun.max", android: "sunny" };

    case 1:
    case 2:
      return isNight
        ? { ios: "cloud.moon", android: "partly_cloudy_night" }
        : { ios: "cloud.sun", android: "partly_cloudy_day" };

    case 3:
      return isNight
        ? { ios: "cloud.moon", android: "cloud" }
        : { ios: "cloud", android: "cloud" };

    case 45:
    case 48:
      return { ios: "cloud.fog", android: "foggy" };

    case 51:
    case 53:
    case 55:
      return isNight
        ? { ios: "cloud.moon.rain", android: "rainy" }
        : { ios: "cloud.drizzle", android: "rainy" };

    case 56:
    case 57:
    case 66:
    case 67:
      return { ios: "cloud.sleet", android: "rainy" };

    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
      return isNight
        ? { ios: "cloud.moon.rain", android: "rainy" }
        : { ios: "cloud.rain", android: "rainy" };

    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return isNight
        ? { ios: "cloud.snow", android: "snowing" }
        : { ios: "snowflake", android: "snowing" };

    case 95:
    case 96:
    case 99:
      return isNight
        ? { ios: "cloud.moon.bolt", android: "thunderstorm" }
        : { ios: "cloud.bolt.rain", android: "thunderstorm" };

    default:
      return isNight
        ? { ios: "cloud.moon", android: "cloud" }
        : { ios: "cloud", android: "cloud" };
  }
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
  isNight,
}: Props) {
  const icon = weatherIconName(code, isNight);
  const resolvedTint = tintColor ?? getWeatherSymbolColor(code, isNight);

  return (
    <SymbolView
      name={
        {
          ios: isNight ? icon.ios + ".fill" : icon.ios,
          android: icon.android,
          web: icon.android,
        } as any
      }
      tintColor={resolvedTint}
      size={size}
    />
  );
}
