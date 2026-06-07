import { Pressable, StyleSheet, Text } from "react-native";
import { Colors, FontSizes } from "@/constants/theme";

const BUTTON_HEIGHT = 80;
const BUTTON_RADIUS = BUTTON_HEIGHT / 2;
const BUTTON_FONT_SIZE = FontSizes.large;

export type CalculatorButtonType = "number" | "operator" | "equal" | "function";

export type CalculatorButtonProps = {
  label: string;
  type: CalculatorButtonType;
  onPress: () => void;
};

export default function CalculatorButton({
  label,
  type,
  onPress,
}: CalculatorButtonProps) {
  const { background, text } = BUTTON_TYPE_CONFIG[type];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BUTTON_RADIUS,
    height: BUTTON_HEIGHT,
  },
  text: {
    fontSize: BUTTON_FONT_SIZE,
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.7,
  },
});

const BUTTON_TYPE_CONFIG: Record<
  CalculatorButtonType,
  { background: string; text: string }
> = {
  number: { background: Colors.number, text: Colors.text },
  operator: { background: Colors.operator, text: Colors.text },
  equal: { background: Colors.operator, text: Colors.text },
  function: { background: Colors.function, text: Colors.textDark },
};
