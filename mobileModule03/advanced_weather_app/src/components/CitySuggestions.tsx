import { View, Pressable, Text, StyleSheet, Platform } from "react-native";
import { GlassView } from "expo-glass-effect";
import {
  BorderRadius,
  colors,
  FontSizes,
  Spacing,
  WeatherDefaults,
} from "@/constants/theme";
import type { GeocodingSuggestion } from "@/services/geocoding";

interface Props {
  suggestions: GeocodingSuggestion[];
  onSelect: (suggestion: GeocodingSuggestion) => void;
}

export default function CitySuggestions({ suggestions, onSelect }: Props) {
  if (suggestions.length === 0) return null;

  const rows = suggestions.map((suggestion, index) => {
    return (
      <Pressable
        key={suggestion.id}
        style={{
          ...styles.row,
          borderBottomWidth:
            index === suggestions.length - 1 ? 0 : StyleSheet.hairlineWidth,
        }}
        onPress={() => onSelect(suggestion)}
      >
        <Text style={styles.city}>{suggestion.city}, </Text>
        <Text style={styles.text}>
          {[suggestion.region, suggestion.country].filter(Boolean).join(", ")}
        </Text>
      </Pressable>
    );
  });

  // GlassView is iOS-only; fall back to a solid View elsewhere
  if (Platform.OS === "ios") {
    return (
      <GlassView
        style={styles.dropdown}
        isInteractive
        glassEffectStyle={"regular"}
      >
        {rows}
      </GlassView>
    );
  }

  return <View style={[styles.dropdown, styles.dropdownAndroid]}>{rows}</View>;
}

const styles = StyleSheet.create({
  dropdown: {
    position: "absolute",
    top: WeatherDefaults.searchBarHeight + Spacing.two,
    left: 0,
    right: 0,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    gap: Spacing.one,
    paddingVertical: Spacing.one,
  },
  dropdownAndroid: {
    backgroundColor: colors.backgroundLight,
  },
  row: {
    flexDirection: "row",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderBottomColor: colors.background,
  },

  city: {
    fontWeight: "bold",
    color: colors.text,
    fontSize: FontSizes.small,
  },
  text: {
    color: colors.textMuted,
    fontSize: FontSizes.small,
  },
});
