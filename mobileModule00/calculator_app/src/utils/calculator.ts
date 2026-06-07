import { evaluate } from "mathjs";
import { OPERATORS } from "@/constants/calculator";

export function toMathExpression(expr: string): string {
  return expr.replace(/÷/g, "/").replace(/×/g, "*");
}

export function formatResult(value: number): string {
  if (!isFinite(value)) return "Error";
  if (Math.abs(value) > 1e15) return value.toExponential(10);
  const str = parseFloat(value.toFixed(10)).toString();
  return str;
}

export function evaluateExpression(expr: string): string {
  try {
    const mathExpr = toMathExpression(expr);
    const result = evaluate(mathExpr);
    if (typeof result === "number") {
      return formatResult(result);
    }
    return "Error";
  } catch {
    return "Error";
  }
}

export function getLastToken(expr: string): string {
  const tokens = expr.trim().split(/\s+/);
  return tokens[tokens.length - 1] || "";
}

export function isOperator(token: string): boolean {
  return OPERATORS.includes(token);
}

export function hasDecimal(token: string): boolean {
  return token.includes(".");
}
