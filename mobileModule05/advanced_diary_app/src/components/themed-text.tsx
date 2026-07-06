import { Platform, StyleSheet, Text, type TextProps } from "react-native";

import { FontSizes, ThemeColor, colors } from "@/constants/theme";

export type ThemedTextProps = TextProps & {
  type?:
    | "default"
    | "title"
    | "small"
    | "smallBold"
    | "subtitle"
    | "link"
    | "linkPrimary"
    | "code"
    | "button";
  themeColor?: ThemeColor;
};

export function ThemedText({
  style,
  type = "default",
  themeColor,
  ...rest
}: ThemedTextProps) {
  return (
    <Text
      style={[
        { color: colors[themeColor ?? "text"] },
        type === "default" && styles.default,
        type === "title" && styles.title,
        type === "small" && styles.small,
        type === "smallBold" && styles.smallBold,
        type === "subtitle" && styles.subtitle,
        type === "link" && styles.link,
        type === "linkPrimary" && styles.linkPrimary,
        type === "button" && styles.button,
        type === "code" && styles.code,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: FontSizes.small,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: FontSizes.small,
    lineHeight: 20,
    fontWeight: 700,
  },
  default: {
    fontSize: FontSizes.medium,
    lineHeight: 24,
    fontWeight: 500,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: 600,
    lineHeight: 52,
  },
  subtitle: {
    fontSize: FontSizes.subtitle,
    lineHeight: 44,
    fontWeight: 600,
  },
  link: {
    lineHeight: 30,
    fontSize: FontSizes.small,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: FontSizes.small,
    color: "#3c87f7",
  },
  button: {
    fontSize: FontSizes.small,
    fontWeight: "600",
    lineHeight: 20,
  },
  code: {
    fontFamily: "monospace",
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: FontSizes.xs,
  },
});
