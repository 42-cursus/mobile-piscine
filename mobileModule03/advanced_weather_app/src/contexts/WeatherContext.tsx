import { createContext } from "react";
import type { WeatherData } from "@/services/weather";

interface WeatherContextValue {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
}

export const WeatherContext = createContext<WeatherContextValue>({
  weather: null,
  isLoading: false,
  error: null,
});
