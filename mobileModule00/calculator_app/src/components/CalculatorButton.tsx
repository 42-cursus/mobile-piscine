import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet, Text } from "react-native";
import { CalculatorDefaults, Colors, FontSizes } from "@/constants/theme";
import useOrientation from "@/hooks/useOrientation";

export type CalculatorButtonType = "number" | "operator" | "equal" | "function";

export type CalculatorButtonProps = {
  label: string;
  type: CalculatorButtonType;
  onPress: () => void;
};

const HAPTIC_MAP: Record<CalculatorButtonType, Haptics.ImpactFeedbackStyle> = {
  number: Haptics.ImpactFeedbackStyle.Light,
  operator: Haptics.ImpactFeedbackStyle.Medium,
  equal: Haptics.ImpactFeedbackStyle.Heavy,
  function: Haptics.ImpactFeedbackStyle.Light,
};

export default function CalculatorButton({
  label,
  type,
  onPress,
}: CalculatorButtonProps) {
  const isLandscape = useOrientation();

  const layout = isLandscape
    ? {
        height: CalculatorDefaults.buttonHeightLandscape,
        radius: CalculatorDefaults.borderRadiusLandscape,
        font: FontSizes.medium,
      }
    : {
        height: CalculatorDefaults.buttonHeightPortrait,
        radius: CalculatorDefaults.borderRadiusPortrait,
        font: FontSizes.large,
      };

  const { background, text } = BUTTON_TYPE_CONFIG[type];

  const handlePress = () => {
    try {
      Haptics.impactAsync(HAPTIC_MAP[type]);
    } catch {}
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: background,
          borderRadius: layout.radius,
          height: layout.height,
        },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: text, fontSize: layout.font }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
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
