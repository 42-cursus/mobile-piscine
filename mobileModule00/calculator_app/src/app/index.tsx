import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CalculatorButton from "@/components/CalculatorButton";
import CalculatorDisplay from "@/components/CalculatorDisplay";
import CalculatorGrid from "@/components/CalculatorGrid";
import GridCell from "@/components/GridCell";
import useOrientation from "@/hooks/useOrientation";
import { Colors, FontSizes, Spacing } from "@/constants/theme";
import useCalculator from "@/hooks/useCalculator";
import { BUTTONS } from "@/constants/calculator";

export default function CalculatorScreen() {
  const { expression, result, handleInput } = useCalculator();
  const isLandscape = useOrientation();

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
