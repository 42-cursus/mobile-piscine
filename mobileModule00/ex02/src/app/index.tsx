import { useState, useCallback, useMemo } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CalculatorButton, {
  CalculatorButtonType,
} from "@/components/CalculatorButton";
import CalculatorDisplay from "@/components/CalculatorDisplay";
import CalculatorGrid from "@/components/CalculatorGrid";
import GridCell from "@/components/GridCell";
import { Colors, FontSizes, Spacing } from "@/constants/theme";

type ButtonItem = {
  label: string;
  type: CalculatorButtonType;
  span?: number;
};

const BUTTONS: ButtonItem[] = [
  { label: "AC", type: "function", span: 2 },
  { label: "C", type: "function" },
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

type CalculatorState = {
  expression: string;
  result: string;
};

function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    expression: "0",
    result: "0",
  });

  const handleInput = useCallback((label: string) => {
    console.log(`Pressed ${label}`);
    // TODO: Implement calculator logic for the ex03
  }, []);

  return useMemo(
    () => ({
      ...state,
      handleInput,
    }),
    [state, handleInput],
  );
}

export default function CalculatorScreen() {
  const { expression, result, handleInput } = useCalculator();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const buttons = useMemo(
    () =>
      BUTTONS.map((button) => (
        <GridCell key={button.label} span={button.span}>
          <CalculatorButton
            label={button.label}
            type={button.type}
            onPress={() => handleInput(button.label)}
          />
        </GridCell>
      )),
    [handleInput],
  );

  return (
    <SafeAreaView
      style={[styles.container, isLandscape && styles.containerLandscape]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Calculator</Text>
      </View>
      <CalculatorDisplay expression={expression} result={result} />
      <CalculatorGrid>{buttons}</CalculatorGrid>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingVertical: Spacing.medium,
    paddingHorizontal: Spacing.small,
    gap: Spacing.medium,
  },
  containerLandscape: {
    paddingVertical: 0,
  },
  header: {
    alignItems: "center",
    marginBottom: "auto",
  },
  title: {
    color: Colors.text,
    fontSize: FontSizes.medium,
    fontWeight: "bold",
  },
});
