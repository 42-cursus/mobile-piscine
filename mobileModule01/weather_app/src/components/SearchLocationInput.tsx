import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { SymbolView } from "expo-symbols";
import {
  BorderRadius,
  colors,
  FontSizes,
  Spacing,
  WeatherDefaults,
} from "@/constants/theme";

interface Props {
  query: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export default function SearchLocationInput({
  query: value,
  onChangeText,
  placeholder = "Search for a city",
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
      />
      <Pressable onPress={() => onChangeText("Geolocation")} hitSlop={8}>
        <SymbolView
          name={{
            ios: "location.fill",
            android: "my_location",
            web: "my_location",
          }}
          tintColor={colors.textMuted}
          size={20}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.backgroundLight,
    borderRadius: BorderRadius.large,
    paddingHorizontal: Spacing.three,
    height: WeatherDefaults.searchBarHeight,
    gap: Spacing.three,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: FontSizes.small,
  },
});
