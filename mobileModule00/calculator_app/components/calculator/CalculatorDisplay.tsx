import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export type CalculatorDisplayProps = {
  expression?: string;
  result: string;
  size?: "large" | "small";
};

export default function CalculatorDisplay({ expression = "", result }: CalculatorDisplayProps) {
  return (
    <View style={styles.container}>
      {expression && <Text style={styles.expression} >
        {expression}
      </Text>}
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  expression: {
    fontSize: 32,
    fontWeight: "400",
    color: Colors.textMuted,
  },
  result: {
    fontSize: 60,
    fontWeight: "500",
    color: Colors.text,
  },
});
