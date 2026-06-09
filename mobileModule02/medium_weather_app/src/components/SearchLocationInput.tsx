import { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as Location from "expo-location";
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
  const [isLocating, setIsLocating] = useState(false);

  const handleLocateMe = async () => {
    setIsLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Location permission is needed to detect your current city.",
        );
        return;
      }

      // Fast fallback: try last known position first, then fresh GPS fix
      let loc = await Location.getLastKnownPositionAsync({
        maxAge: 60_000, // 1 minute cache
      });
      if (!loc) {
        loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      }

      const [address] = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      if (address) {
        const parts = [address.city, address.region, address.country].filter(
          Boolean,
        );
        onChangeText(parts.join(", "));
      }
    } catch {
      Alert.alert(
        "Error",
        "Could not determine your location. Please try again.",
      );
    } finally {
      setIsLocating(false);
    }
  };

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
      <Pressable onPress={handleLocateMe} disabled={isLocating} hitSlop={8}>
        {isLocating ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <SymbolView
            name={{
              ios: "location.fill",
              android: "my_location",
              web: "my_location",
            }}
            tintColor={colors.textMuted}
            size={20}
          />
        )}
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
