import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopBar from "@/components/TopBar";
import AppTabs from "@/components/AppTabs";
import { WeatherContext } from "@/contexts/WeatherContext";

export default function Layout() {
  const [query, setQuery] = useState("");

  return (
    <SafeAreaProvider>
      <TopBar query={query} onChangeText={setQuery} />
      <WeatherContext value={query}>
        <AppTabs />
      </WeatherContext>
    </SafeAreaProvider>
  );
}
