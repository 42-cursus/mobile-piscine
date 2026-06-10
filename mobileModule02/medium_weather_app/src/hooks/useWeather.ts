import { LocationContext } from "@/contexts/LocationContext";
import { fetchWeather, WeatherData } from "@/services/weather";
import { useContext, useEffect, useState } from "react";

export function useWeather() {
  const [isLoading, setIsLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);

  // Get the location from the context
  const { location } = useContext(LocationContext);

  useEffect(() => {
    if (!location) {
      console.log("No location");
      return;
    }

    console.log("Fetching weather for", location.address.city);
    setIsLoading(true);

    fetchWeather(location.coords.latitude, location.coords.longitude)
      .then(setWeather)
      .finally(() => setIsLoading(false));

    console.log("Weather fetch initiated");
  }, [location]);

  return { weather, isLoading };
}
