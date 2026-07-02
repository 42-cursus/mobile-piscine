import { Image, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { ThemedText } from "@/components/themed-text";
import { colors, Spacing } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const avatar = session?.user?.user_metadata?.avatar_url as string | undefined;

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : null}
        <ThemedText type="subtitle">
          Hello {session?.user?.user_metadata?.full_name ?? "User"}
        </ThemedText>
        <ThemedText type="small">{session?.user?.email ?? "user"}</ThemedText>
        <Button
          label="Sign out"
          symbol={{ android: "logout" }}
          onPress={signOut}
          style={styles.signOut}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.three,
    maxWidth: 800,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  signOut: {
    marginTop: Spacing.four,
  },
});
