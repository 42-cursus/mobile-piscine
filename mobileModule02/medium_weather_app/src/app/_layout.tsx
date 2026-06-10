import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopBar from "@/components/TopBar";
import AppTabs from "@/components/AppTabs";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { SearchContext } from "@/contexts/SearchContext";
import { useWeather } from "@/hooks/useWeather";
import { WeatherContext } from "@/contexts/WeatherContext";

export default function Layout() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState<LocationData | null>(null);
  const { weather, isLoading, error } = useWeather(location);

  return (
    <SafeAreaProvider>
      <SearchContext value={{ query, setQuery }}>
        <LocationContext value={{ location, setLocation }}>
          <WeatherContext value={{ weather, isLoading, error }}>
            <TopBar />
            <AppTabs />
          </WeatherContext>
        </LocationContext>
      </SearchContext>
    </SafeAreaProvider>
  );
}
