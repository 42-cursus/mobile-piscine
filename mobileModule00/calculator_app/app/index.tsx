import type { CalculatorButtonType } from "@/components/calculator/CalculatorButton";
import CalculatorButton from "@/components/calculator/CalculatorButton";
import CalculatorDisplay from "@/components/calculator/CalculatorDisplay";
import CalculatorGrid from "@/components/calculator/CalculatorGrid";
import { Colors } from "@/constants/theme";
import { useState } from "react";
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
  let operators: string[] = [];
  let operands: string[] = [];

  const [expression, setExpression] = useState("0");
  const [currentEntry, setCurrentEntry] = useState("0");

  // function handleButtonPress(button: CalculatorButtonItem) {
  //   switch (button.type) {
  //     case "function":
  //       if (button.label === "AC") {
  //         operators = [];
  //         operands = [];
  //         setExpression("0");
  //         console.log("Cleared all");
  //       }
  //       break;

  //     case "operator":
  //       operators.push(button.label);
  //       setExpression((prev) => prev + " " + button.label);
  //       break;

  //     case "number":
  //       operands.push(button.label);
  //       setExpression((prev) => prev + " " + button.label);
  //       break;

  //     default:
  //       break;
  //   }

  //   // console.log({ operators, operands });
  // }

  function handleButtonPress(button: CalculatorButtonItem) {
    switch (button.type) {
      case "function":
        if (button.label === "AC") {
          operators = [];
          operands = [];
          setExpression("0");
          setCurrentEntry("0");
          console.log("Cleared all");
        }

        break;

      case "operator":
        break;

      case "number":
        setCurrentEntry((prev) => prev + button.label);
        break;
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Calculator</Text>
      <CalculatorDisplay result={currentEntry} expression={expression} />
      <CalculatorGrid columns={4} gap={8}>
        {calculatorButtons.map((button, index) => (
          <CalculatorButton
            key={index}
            label={button.label}
            type={button.type}
            onPress={() => {
              handleButtonPress(button);
            }}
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
