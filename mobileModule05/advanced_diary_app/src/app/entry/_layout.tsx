import { Stack } from "expo-router";

export default function EntryLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: "Back",
      }}
    >
      <Stack.Screen name="new" options={{ title: "New Entry" }} />
      <Stack.Screen name="[id]" options={{ title: "Entry" }} />
    </Stack>
  );
}
