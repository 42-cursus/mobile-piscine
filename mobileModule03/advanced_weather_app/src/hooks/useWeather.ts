import { LocationData } from "@/contexts/LocationContext";
import { fetchWeather, WeatherData } from "@/services/weather";
import { useEffect, useState } from "react";

export function useWeather(location: LocationData | null) {
  const [isLoading, setIsLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) {
      setError(null);
      return;
    }

    setError(null);
    setIsLoading(true);

    fetchWeather(location.coords.latitude, location.coords.longitude)
      .then((data) => {
        if (data) {
          setWeather(data);
          setError(null);
        } else {
          setWeather(null);
          setError(
            "Failed to load weather data. The API may be unavailable, or the location may not have a valid forecast.",
          );
        }
      })
      .catch(() => {
        setWeather(null);
        setError("A network error occurred while fetching weather data.");
      })
      .finally(() => setIsLoading(false));
  }, [location]);

  return { weather, isLoading, error };
}
