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
    hourly: "temperature_2m,wind_speed_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  });

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    const raw = await res.json();

    if (!res.ok) {
      throw new Error(raw.reason ?? "Weather API error");
    }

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
