import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";

export default function HomeScreen() {
  const { session, signOut } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          My Diary
        </ThemedText>
        <ThemedText themeColor="textSecondary">
          Welcome, {session?.user?.email ?? "user"}
        </ThemedText>
        <Button
          label="Sign out"
          symbol={{ android: "logout" }}
          onPress={signOut}
          style={styles.signOut}
        />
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
    justifyContent: "center",
    gap: Spacing.three,
    maxWidth: 800,
  },
  title: {
    textAlign: "center",
  },
  signOut: {
    marginTop: Spacing.four,
  },
});
