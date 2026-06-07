import { useState, useCallback, useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CalculatorButton, {
  CalculatorButtonType,
} from "@/components/CalculatorButton";
import CalculatorDisplay from "@/components/CalculatorDisplay";
import CalculatorGrid from "@/components/CalculatorGrid";
import GridCell from "@/components/GridCell";
import useOrientation from "@/hooks/useOrientation";
import { Colors, FontSizes, Spacing } from "@/constants/theme";
import { MathExpression } from "math-expressions";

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

const OPERATORS = ["÷", "×", "-", "+"];

function toMathExpression(expr: string): string {
  return expr.replace(/÷/g, "/").replace(/×/g, "*");
}

function formatResult(value: number): string {
  if (!isFinite(value)) return "Error";
  if (Math.abs(value) > 1e15) return value.toExponential(10);
  const str = parseFloat(value.toFixed(10)).toString();
  return str;
}

function evaluateExpression(expr: string): string {
  try {
    const mathExpr = toMathExpression(expr);
    const result = MathExpression.evaluate(mathExpr);
    if (typeof result === "number") {
      return formatResult(result);
    }
    return "Error";
  } catch {
    return "Error";
  }
}

function getLastToken(expr: string): string {
  const tokens = expr.trim().split(/\s+/);
  return tokens[tokens.length - 1] || "";
}

function isOperator(token: string): boolean {
  return OPERATORS.includes(token);
}

function hasDecimal(token: string): boolean {
  return token.includes(".");
}

type CalculatorState = {
  expression: string;
  result: string;
  evaluated: boolean;
};

function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    expression: "0",
    result: "0",
    evaluated: false,
  });

  const handleInput = useCallback((label: string) => {
    setState((prev) => {
      let { expression, result, evaluated } = prev;

      if (label === "AC") {
        return { expression: "0", result: "0", evaluated: false };
      }

      if (label === "C") {
        if (expression === "0" || expression.length === 1) {
          return { expression: "0", result: "0", evaluated: false };
        }
        expression = expression.slice(0, -1).trim();
        if (expression === "" || expression === "0") {
          return { expression: "0", result: "0", evaluated: false };
        }
        return { expression, result: "0", evaluated: false };
      }

      if (label === "=") {
        if (evaluated) return prev;
        const lastToken = getLastToken(expression);
        if (isOperator(lastToken)) return prev;
        const newResult = evaluateExpression(expression);
        return { expression, result: newResult, evaluated: true };
      }

      if (isOperator(label)) {
        if (evaluated) {
          expression = result;
          evaluated = false;
        }
        const lastToken = getLastToken(expression);
        if (isOperator(lastToken)) {
          if (label === "-" && lastToken !== "-") {
            expression = expression + " " + label;
          } else {
            const tokens = expression.trim().split(/\s+/);
            tokens[tokens.length - 1] = label;
            expression = tokens.join(" ");
          }
        } else {
          if (expression === "0" && label !== "-") {
            expression = "0" + " " + label;
          } else {
            expression = expression + " " + label;
          }
        }
        return { expression, result: "0", evaluated: false };
      }

      if (evaluated) {
        if (label === ".") {
          expression = "0.";
        } else {
          expression = label;
        }
        evaluated = false;
        return { expression, result: "0", evaluated };
      }

      const lastToken = getLastToken(expression);
      if (label === ".") {
        if (isOperator(lastToken)) {
          expression = expression + " " + "0.";
        } else if (hasDecimal(lastToken)) {
          return prev;
        } else {
          expression = expression + ".";
        }
      } else {
        if (expression === "0" && lastToken === "0") {
          expression = label;
        } else if (lastToken === "0" && !isOperator(lastToken) && !hasDecimal(lastToken)) {
          const tokens = expression.trim().split(/\s+/);
          tokens[tokens.length - 1] = label;
          expression = tokens.join(" ");
        } else if (isOperator(lastToken)) {
          expression = expression + " " + label;
        } else {
          expression = expression + label;
        }
      }

      return { expression, result: "0", evaluated: false };
    });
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
