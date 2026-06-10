import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopBar from "@/components/TopBar";
import AppTabs from "@/components/AppTabs";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { SearchContext } from "@/contexts/SearchContext";

export default function Layout() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState<LocationData | null>(null);

  return (
    <SafeAreaProvider>
      <SearchContext value={{ query, setQuery }}>
        <LocationContext value={{ location, setLocation }}>
          <TopBar />
          <AppTabs />
        </LocationContext>
      </SearchContext>
    </SafeAreaProvider>
  );
}
