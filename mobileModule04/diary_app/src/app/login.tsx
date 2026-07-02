import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { OAuthButton } from "@/components/auth/oauth-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";

export default function LoginScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.hero}>
          <ThemedText type="title" style={styles.title}>
            Diary
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.subtitle}>
            Sign in to start writing your day.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.actions}>
          <OAuthButton provider="google" />
          <OAuthButton provider="github" />
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.six,
    maxWidth: 800,
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.two,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
  },
  actions: {
    width: "100%",
    alignItems: "center",
    gap: Spacing.two,
    paddingBottom: Spacing.four,
  },
});
