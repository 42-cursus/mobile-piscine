import { Colors } from "@/constants/theme";
import { PlatformPressable } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import { Text } from "react-native";
import { StyleSheet } from "react-native";

export const impactStyles = [
  { label: "Light", style: Haptics.ImpactFeedbackStyle.Light },
  { label: "Medium", style: Haptics.ImpactFeedbackStyle.Medium },
  { label: "Heavy", style: Haptics.ImpactFeedbackStyle.Heavy },
  { label: "Rigid", style: Haptics.ImpactFeedbackStyle.Rigid },
  { label: "Soft", style: Haptics.ImpactFeedbackStyle.Soft },
] as const;

type AppButtonProps = {
  label: string;
  impactStyle?: Haptics.ImpactFeedbackStyle | undefined;
  onPress?: Function;
};

export default function AppButton({ label, impactStyle = undefined, onPress }: AppButtonProps) {
  return (
    <PlatformPressable
      key={label}
      onPress={() => {
        if (process.env.EXPO_OS === "ios") {
          void Haptics.impactAsync(impactStyle);
        }
        console.log(`pressed ${label}`);

        onPress?.();
      }}
      style={styles.button}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </PlatformPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    flex: 1,
    backgroundColor: Colors.dark.backgroundDark,
  },
  button: {
    backgroundColor: Colors.dark.background,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    fontWeight: "600",
    color: Colors.dark.textColor,
  },
});
