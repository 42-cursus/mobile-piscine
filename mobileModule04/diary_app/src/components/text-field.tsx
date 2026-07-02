import { TextInput, StyleSheet } from "react-native";
import type { StyleProp, TextStyle } from "react-native";

import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";

type Props = {
  placeholder: string;
  value: string;
  onChangeText: (s: string) => void;
  multiline?: boolean;
  style?: StyleProp<TextStyle>;
};

export function TextField({
  placeholder,
  value,
  onChangeText,
  multiline,
  style,
}: Props) {
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor={colors.textSecondary}
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
      style={[
        styles.base,
        {
          backgroundColor: colors.backgroundLight,
          color: colors.text,
          borderColor: colors.backgroundDark,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    // borderWidth: 1,
    borderRadius: BorderRadius.medium,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: FontSizes.medium,
  },
});
