import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { colors, FontSizes } from "@/constants/theme";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>404</Text>
      <Text style={styles.subtitle}>Page not found</Text>
      <Link href="/" style={styles.link}>
        <Text style={styles.linkText}>Go back home</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: {
    fontSize: FontSizes.xlarge,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 18,
    color: colors.textMuted,
  },
  link: {
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#ff8c61",
  },
  linkText: {
    color: colors.text,
    fontWeight: "600",
  },
});
