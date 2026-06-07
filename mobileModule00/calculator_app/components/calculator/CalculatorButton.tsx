import { Colors } from "@/constants/theme";
import { PlatformPressable } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import { StyleSheet, Text } from "react-native";

export type CalculatorButtonType = "number" | "operator" | "equal" | "function" | "spacer";

type ButtonTypeConfig = {
  hapticStyle: Haptics.ImpactFeedbackStyle | undefined;
  backgroundColor: string;
  textColor?: string;
};

export type CalculatorButtonProps = {
  label: string;
  type: CalculatorButtonType;
  onPress: () => void;
  span?: number;
};

export type CalculatorButtonLayoutProps = {
  layoutCellWidth?: number;
  layoutColumns?: number;
  layoutGap?: number;
};

export default function CalculatorButton({
  label,
  type,
  onPress,
  span = 1,
  layoutCellWidth = 0,
  layoutColumns = 4,
  layoutGap = 8,
}: CalculatorButtonProps & CalculatorButtonLayoutProps) {
  const { hapticStyle, backgroundColor, textColor } = BUTTON_TYPE_CONFIG[type];
  const safeColumns = Math.max(1, layoutColumns);
  const safeSpan = Math.max(1, Math.min(Math.floor(span), safeColumns));
  const buttonWidth =
    layoutCellWidth > 0 ? layoutCellWidth * safeSpan + layoutGap * (safeSpan - 1) : undefined;
  const unmeasuredBasis = `${100 / safeColumns - 1}%` as `${number}%`;

  return (
    <PlatformPressable
      onPress={() => {
        if (process.env.EXPO_OS === "ios") {
          void Haptics.impactAsync(hapticStyle);
        }
        onPress();
      }}
      style={[
        styles.buttonBase,
        { backgroundColor },
        buttonWidth ? { width: buttonWidth } : { flexBasis: unmeasuredBasis },
      ]}
    >
      <Text style={[styles.buttonTextBase, textColor ? { color: textColor } : null]}>{label}</Text>
    </PlatformPressable>
  );
}

const styles = StyleSheet.create({
  buttonBase: {
    alignItems: "center",
    // aspectRatio: 1,
    borderRadius: 12,
    flexGrow: 0,
    flexShrink: 0,
    justifyContent: "center",
    minHeight: 72,
  },
  buttonTextBase: {
    color: Colors.text,
    fontSize: 32,
    fontWeight: "600",
  },
});

const BUTTON_TYPE_CONFIG: Record<CalculatorButtonType, ButtonTypeConfig> = {
  number: {
    hapticStyle: Haptics.ImpactFeedbackStyle.Rigid,
    backgroundColor: Colors.backgroundLight,
  },
  operator: {
    hapticStyle: Haptics.ImpactFeedbackStyle.Medium,
    backgroundColor: Colors.primaryMuted,
  },
  equal: {
    hapticStyle: Haptics.ImpactFeedbackStyle.Heavy,
    backgroundColor: Colors.primary,
    textColor: Colors.text,
  },
  function: {
    hapticStyle: Haptics.ImpactFeedbackStyle.Heavy,
    backgroundColor: Colors.background,
    textColor: Colors.text,
  },
  spacer: {
    hapticStyle: undefined,
    backgroundColor: "transparent",
  },
};
