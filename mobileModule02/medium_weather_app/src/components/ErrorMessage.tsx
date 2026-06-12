import { View, Text, StyleSheet } from "react-native";
import { colors, FontSizes, Spacing } from "@/constants/theme";
import { SymbolView } from "expo-symbols";

interface Props {
  message: string;
}

export default function ErrorMessage({ message }: Props) {
  return (
    <View style={styles.container}>
      <SymbolView
        name={{
          ios: "exclamationmark.triangle",
          android: "warning",
          web: "warning",
        }}
        tintColor={colors.primary}
        size={24}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  text: {
    fontSize: FontSizes.small,
    color: colors.primary,
    textAlign: "center",
  },
});
