// https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,wind_speed_10m,weather_code&current=temperature_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code

interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  apparent_temperature: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  weather_code: number;
}

interface DailyWeather {
  date: string;
  weather_code: number;
  temperature_2m_max: number;
  temperature_2m_min: number;
}

interface HourlyWeather {
  time: string;
  temperature_2m: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  weather_code: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyWeather[];
  hourly: HourlyWeather[];
}

export async function fetchWeather(
  lat: number,
  lng: number,
): Promise<WeatherData | null> {
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return null;
  }

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    current:
      "temperature_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code",
    hourly: "temperature_2m,wind_speed_10m,wind_direction_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  });

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

    if (!res.ok) {
      const text = await res.text();
      throw new Error(
        `Weather API error (${res.status}): ${text.slice(0, 120)}`,
      );
    }

    const raw = await res.json();

    return {
      current: {
        time: raw.current.time,
        interval: raw.current.interval,
        temperature_2m: raw.current.temperature_2m,
        apparent_temperature: raw.current.apparent_temperature,
        wind_speed_10m: raw.current.wind_speed_10m,
        wind_direction_10m: raw.current.wind_direction_10m,
        weather_code: raw.current.weather_code,
      },
      hourly: raw.hourly.time.map(
        (t: string, i: number): HourlyWeather => ({
          time: t,
          temperature_2m: raw.hourly.temperature_2m[i],
          wind_speed_10m: raw.hourly.wind_speed_10m[i],
          wind_direction_10m: raw.hourly.wind_direction_10m[i],
          weather_code: raw.hourly.weather_code[i],
        }),
      ),
      daily: raw.daily.time.map(
        (d: string, i: number): DailyWeather => ({
          date: d,
          weather_code: raw.daily.weather_code[i],
          temperature_2m_max: raw.daily.temperature_2m_max[i],
          temperature_2m_min: raw.daily.temperature_2m_min[i],
        }),
      ),
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
}

const weatherDescriptions: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

/**
 * Maps a WMO weather code to a human-readable description.
 * Codes outside the known range return "Unknown".
 */
export function weatherDecode(code: number): string {
  return weatherDescriptions[code] ?? "Unknown";
}
