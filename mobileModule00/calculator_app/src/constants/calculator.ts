import { CalculatorButtonType } from "@/components/CalculatorButton";

export type ButtonItem = {
  label: string;
  type: CalculatorButtonType;
  span?: number;
};

export const BUTTONS: ButtonItem[] = [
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

export const OPERATORS = ["÷", "×", "-", "+"];
