import { Stack, DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "react-native";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

SplashScreen.preventAutoHideAsync();

function PlatformBlocker() {
  return (
    <ThemedView style={styles.blocker}>
      <SafeAreaView style={styles.blockerContent}>
        <ThemedText
          type="title"
          style={{ fontWeight: "bold", textAlign: "center" }}
        >
          Android only
        </ThemedText>
        <ThemedText type="default" style={{ textAlign: "center" }}>
          Diary App is built for Android. Run on a device or emulator:
        </ThemedText>
        <ThemedText type="code">vpr android</ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

function RootNav() {
  const { session, loading } = useAuth();
  if (loading) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  if (Platform.OS !== "android") return <PlatformBlocker />;
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <RootNav />
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  blocker: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  blockerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 16,
  },
});
