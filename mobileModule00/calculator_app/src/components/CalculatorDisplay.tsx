import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "@/constants/theme";
import useOrientation from "@/hooks/useOrientation";

export type CalculatorDisplayProps = {
  expression?: string;
  result?: string;
};

export default function CalculatorDisplay({
  expression = "0",
  result = "0",
}: CalculatorDisplayProps) {
  const isLandscape = useOrientation();

  const expressionSize = isLandscape ? FontSizes.medium : FontSizes.large;
  const resultSize = isLandscape ? FontSizes.xlarge : FontSizes.xxlarge;

  return (
    <View style={styles.container}>
      {expression && expression !== "0" && (
        <Text style={[styles.expression, { fontSize: expressionSize }]}>
          {expression}
        </Text>
      )}
      <Text style={[styles.result, { fontSize: resultSize }]}>{result}</Text>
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
    textAlign: "right",
    width: "100%",
  },
  result: {
    color: Colors.text,
    textAlign: "right",
    width: "100%",
  },
});
