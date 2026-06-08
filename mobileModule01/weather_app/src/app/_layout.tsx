import { NativeTabs } from "expo-router/unstable-native-tabs";
import { colors } from "@/constants/theme";
import { TextInput, StyleSheet, View } from "react-native";
import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Layout() {
  const [text, onChangeText] = useState("");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={text}
          placeholder="Search for a city"
          placeholderTextColor="#888"
        />
      </SafeAreaView>
      <NativeTabs
        backgroundColor={colors.background}
        indicatorColor={colors.backgroundElement}
        labelStyle={{ selected: { color: colors.text } }}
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
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  input: {
    // height: 40,
    // margin: 12,
    // borderWidth: 1,
    // borderColor: "#555",
    // borderRadius: 8,
    // padding: 10,
    // color: "#fff",
  },
  tabContainer: {
    flex: 1,
  },
});
