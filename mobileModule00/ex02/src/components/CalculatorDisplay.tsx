import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "@/constants/theme";

export type CalculatorDisplayProps = {
  expression?: string;
  result?: string;
};

export default function CalculatorDisplay({
  expression = "0",
  result = "0",
}: CalculatorDisplayProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.expression}>{expression}</Text>
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.small,
    width: "100%",
  },
  expression: {
    color: Colors.textMuted,
    fontSize: FontSizes.large,
    textAlign: "right",
    width: "100%",
  },
  result: {
    color: Colors.text,
    fontSize: FontSizes.xxlarge,
    textAlign: "right",
    width: "100%",
  },
});
