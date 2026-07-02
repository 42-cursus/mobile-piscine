import {
  Pressable,
  View,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
} from "react-native";
import { Image, ImageSource } from "expo-image";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { ThemedText } from "./themed-text";
import { BorderRadius, FontSizes, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  label: string;
  onPress: () => void;
  colors?: { bg: string; fg?: string; border: string };
  busy?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  symbol?: SymbolViewProps["name"];
  iconSource?: ImageSource | number | string;
};

export function Button({
  label,
  onPress,
  colors,
  busy,
  disabled,
  style,
  symbol,
  iconSource,
}: Props) {
  const theme = useTheme();
  const { bg = theme.backgroundLight, border = theme.backgroundDark } =
    colors ?? {};
  const fg = colors?.fg ?? theme.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || busy}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, borderColor: border },
        pressed && styles.pressed,
        style,
      ]}
    >
      {busy ? (
        <ActivityIndicator color={fg} />
      ) : (
        <>
          {symbol ? (
            <View style={styles.iconBox}>
              <SymbolView name={symbol} tintColor={fg} size={FontSizes.large} />
            </View>
          ) : iconSource ? (
            <View style={styles.iconBox}>
              <Image
                source={iconSource}
                style={styles.iconImage}
                contentFit="contain"
                transition={100}
              />
            </View>
          ) : null}
          <ThemedText type="button" style={{ color: fg }}>
            {label}
          </ThemedText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: "100%",
    maxWidth: 320,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
  iconBox: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  iconImage: {
    width: "100%",
    height: "100%",
  },
});
