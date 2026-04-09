import type { CalculatorButtonType } from "@/components/calculator/CalculatorButton";
import CalculatorButton from "@/components/calculator/CalculatorButton";
import CalculatorDisplay from "@/components/calculator/CalculatorDisplay";
import CalculatorGrid from "@/components/calculator/CalculatorGrid";
import { Colors } from "@/constants/theme";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CalculatorButtonItem = {
  label: string;
  type: CalculatorButtonType;
  span?: number;
};

const calculatorButtons: CalculatorButtonItem[] = [
  { label: "AC", type: "function" },
  { label: "C", type: "function", span: 2 },
  // { label: "", type: "spacer" },
  { label: "÷", type: "operator" },
  { label: "7", type: "number" },
  { label: "8", type: "number" },
  { label: "9", type: "number" },
  { label: "×", type: "operator" },
  { label: "4", type: "number" },
  { label: "5", type: "number" },
  { label: "6", type: "number" },
  { label: "-", type: "operator" },
  { label: "1", type: "number" },
  { label: "2", type: "number" },
  { label: "3", type: "number" },
  { label: "+", type: "operator" },
  { label: "0", type: "number", span: 2 },
  { label: ".", type: "number" },
  { label: "=", type: "equal" },
];

export default function CalculatorScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Calculator</Text>
      <CalculatorDisplay result={"0"} expression="0" />
      <CalculatorGrid columns={4} gap={8}>
        {calculatorButtons.map((button, index) => (
          <CalculatorButton
            key={index}
            label={button.label}
            type={button.type}
            onPress={() => console.log(`Pressed ${button.label}`)}
            span={button.span}
          />
        ))}
      </CalculatorGrid>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
    padding: 16,
    // height: "100%",
    justifyContent: "flex-end",
    // alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: "600",
    color: Colors.text,
    alignSelf: "center",
    marginBottom: 16,
  },
});
