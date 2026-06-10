import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopBar from "@/components/TopBar";
import AppTabs from "@/components/AppTabs";
import { WeatherContext } from "@/contexts/WeatherContext";

export default function Layout() {
  const [query, setQuery] = useState("");

  return (
    <SafeAreaProvider>
      <WeatherContext.Provider value={query}>
        <TopBar query={query} onChangeText={setQuery} />
        <AppTabs />
      </WeatherContext.Provider>
    </SafeAreaProvider>
  );
}
