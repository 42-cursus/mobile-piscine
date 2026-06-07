import { PlatformPressable } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import { StyleProp, StyleSheet, Text, TextStyle, ViewStyle } from "react-native";

type AppButtonProps = {
  label: string;
  impactStyle?: Haptics.ImpactFeedbackStyle | undefined;
  onPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
};

export default function AppButton({
  label,
  onPress,
  impactStyle = undefined,
  buttonStyle = undefined,
  labelStyle = undefined,
}: AppButtonProps) {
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
      style={[styles.button, buttonStyle]}
    >
      <Text style={[styles.buttonText, labelStyle]}>{label}</Text>
    </PlatformPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    flex: 1,
    // backgroundColor: Colors.dark.backgroundDark,
    backgroundColor: "#333333",
  },
  button: {
    // backgroundColor: Colors.dark.background,
    // paddingVertical: 12,
    // paddingHorizontal: 16,
    // borderRadius: 8,

    // margin: 4,
    // backgroundColor: "#ddd",
    backgroundColor: "#555555",
    borderRadius: 12,
    justifyContent: "center",
    // alignSelf: 'center',
    aspectRatio: "1",

    alignItems: "center",
    marginHorizontal: "1%",
    marginBottom: 6,
    flexBasis: "30%",
    // flex: 1,
  },
  buttonText: {
    fontWeight: "600",
    fontSize: 18,
    color: "#FFFFFF",
    // color: Colors.dark.textColor,
  },
});
