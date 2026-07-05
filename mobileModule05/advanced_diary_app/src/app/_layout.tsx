import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemedText } from "@/components/themed-text";
import { colors, Spacing } from "@/constants/theme";

SplashScreen.preventAutoHideAsync();

function PlatformBlocker() {
  return (
    <SafeAreaView style={styles.blocker}>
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
  );
}

function RootNav() {
  const { session, loading } = useAuth();
  if (loading) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="entry" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  if (Platform.OS !== "android") return <PlatformBlocker />;
  return (
    <AuthProvider>
      <RootNav />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  blocker: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.four,
    gap: Spacing.three,
  },
});
