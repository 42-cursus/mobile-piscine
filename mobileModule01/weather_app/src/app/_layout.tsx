import { NativeTabs } from "expo-router/unstable-native-tabs";
import { colors, Spacing } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { useState } from "react";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import SearchLocationInput from "@/components/SearchLocationInput";
import { WeatherContext } from "@/contexts/WeatherContext";

export default function Layout() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");

  return (
    <SafeAreaProvider>
      <WeatherContext value={query}>
        <View
          style={[
            styles.safeArea,
            {
              paddingTop: Math.max(insets.top, Spacing.three),
              paddingHorizontal: Math.max(insets.left, Spacing.three),
            },
          ]}
        >
          <SearchLocationInput query={query} onChangeText={setQuery} />
        </View>
        <NativeTabs
          backgroundColor={colors.background}
          indicatorColor={colors.backgroundLight}
          iconColor={{ selected: colors.primary }}
        >
          <NativeTabs.Trigger name="index">
            <NativeTabs.Trigger.Label>Currently</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="target" md="target" />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="today">
            <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={{ default: "clock", selected: "clock.fill" }}
              md="today"
            />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="weekly">
            <NativeTabs.Trigger.Label>Weekly</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={{ default: "calendar", selected: "calendar" }}
              md="calendar_view_week"
            />
          </NativeTabs.Trigger>
        </NativeTabs>
      </WeatherContext>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    paddingVertical: Spacing.two,
  },
});
