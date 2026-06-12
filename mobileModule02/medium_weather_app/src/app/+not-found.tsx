import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { BorderRadius, Spacing, colors, FontSizes } from "@/constants/theme";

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
    gap: Spacing.two,
    backgroundColor: colors.background,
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
    marginTop: Spacing.three,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: BorderRadius.medium,
    backgroundColor: colors.primary,
  },
  linkText: {
    color: colors.text,
    fontWeight: "600",
  },
});
