import { useState, useCallback, useMemo } from "react";
import {
  evaluateExpression,
  getLastToken,
  isOperator,
  hasDecimal,
} from "@/utils/calculator";

export type CalculatorState = {
  current: string;
  history: string;
  evaluated: boolean;
};

export default function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    current: "0",
    history: "",
    evaluated: false,
  });

  const handleInput = useCallback((label: string) => {
    setState((prev) => {
      let { current, history, evaluated } = prev;

      if (label === "AC") {
        return { current: "0", history: "", evaluated: false };
      }

      if (current === "Error") {
        current = "0";
        history = "";
        evaluated = false;
      }

      if (label === "C") {
        if (evaluated) {
          return { current: "0", history, evaluated: false };
        }
        if (current === "0" || current.length === 1) {
          return { current: "0", history, evaluated: false };
        }
        current = current.slice(0, -1).trim();
        if (current === "" || current === "0") {
          return { current: "0", history, evaluated: false };
        }
        return { current, history, evaluated: false };
      }

      if (label === "=") {
        if (evaluated) return prev;
        const lastToken = getLastToken(current);
        if (isOperator(lastToken)) {
          const tokens = current.trim().split(/\s+/);
          while (tokens.length > 0 && isOperator(tokens[tokens.length - 1])) {
            tokens.pop();
          }
          current = tokens.join(" ");
        }
        const newResult = evaluateExpression(current);
        return { current: newResult, history: current, evaluated: true };
      }

      if (isOperator(label)) {
        if (evaluated) {
          history = "";
          evaluated = false;
        }
        const lastToken = getLastToken(current);
        if (isOperator(lastToken)) {
          if (label === "-" && lastToken !== "-") {
            current = current + " " + label;
          } else {
            const tokens = current.trim().split(/\s+/);
            while (tokens.length > 0 && isOperator(tokens[tokens.length - 1])) {
              tokens.pop();
            }
            tokens.push(label);
            current = tokens.join(" ");
          }
        } else {
          if (current === "0" && label !== "-") {
            current = "0" + " " + label;
          } else {
            current = current + " " + label;
          }
        }
        return { current, history, evaluated: false };
      }

      if (evaluated) {
        if (label === ".") {
          current = "0.";
        } else {
          current = label;
        }
        evaluated = false;
        return { current, history, evaluated };
      }

      const lastToken = getLastToken(current);
      if (label === ".") {
        if (isOperator(lastToken)) {
          current = current + " " + "0.";
        } else if (hasDecimal(lastToken)) {
          return prev;
        } else {
          current = current + ".";
        }
      } else {
        if (current === "0" && lastToken === "0") {
          current = label;
        } else if (
          lastToken === "0" &&
          !isOperator(lastToken) &&
          !hasDecimal(lastToken)
        ) {
          const tokens = current.trim().split(/\s+/);
          tokens[tokens.length - 1] = label;
          current = tokens.join(" ");
        } else if (isOperator(lastToken)) {
          current = current + " " + label;
        } else {
          current = current + label;
        }
      }

      return { current, history, evaluated: false };
    });
  }, []);

  return useMemo(
    () => ({
      expression: state.history,
      result: state.current,
      handleInput,
    }),
    [state, handleInput],
  );
}
