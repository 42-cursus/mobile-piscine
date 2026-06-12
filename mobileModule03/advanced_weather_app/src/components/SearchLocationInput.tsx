import { useContext, useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Keyboard,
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
import { GeocodingSuggestion } from "@/services/geocoding";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { useCitySuggestions } from "@/hooks/useCitySuggestions";
import CitySuggestions from "./CitySuggestions";

interface Props {
  query: string;
  onQueryChange: (text: string) => void;
  placeholder?: string;
}

export default function SearchLocationInput({
  query: value,
  onQueryChange: setQuery,
  placeholder = "Search for a city",
}: Props) {
  const [isLocating, setIsLocating] = useState(false);
  const { setLocation } = useContext(LocationContext);
  const [searchQuery, setSearchQuery] = useState(value);
  const { suggestions } = useCitySuggestions(searchQuery);

  const handleChangeText = (text: string) => {
    setQuery(text);
    setSearchQuery(text);
  };

  const handleClear = () => {
    setQuery("");
    setSearchQuery("");
  };

  const handleSelectSuggestion = (suggestion: GeocodingSuggestion) => {
    Keyboard.dismiss();

    const parts = [
      suggestion.city,
      suggestion.region,
      suggestion.country,
    ].filter(Boolean);

    const label = parts.join(", ");
    // Clear the search input so the keyboard has no text to autocorrect.
    // The city name is already shown in the location card on each tab.
    setQuery("");
    setSearchQuery("");

    setLocation({
      coords: {
        latitude: suggestion.latitude,
        longitude: suggestion.longitude,
      },
      address: {
        streetNumber: null,
        street: null,
        district: null,
        city: suggestion.city,
        region: suggestion.region,
        country: suggestion.country,
      },
      timestamp: Date.now(),
      label,
    });
  };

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
        const formattedAddress = parts.join(", ");
        setQuery(formattedAddress);
        setSearchQuery("");

        const newLocation: LocationData = {
          coords: {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
          },
          address: {
            streetNumber: address.streetNumber ?? null,
            street: address.street ?? null,
            district: address.district ?? null,
            city: address.city ?? null,
            region: address.region ?? null,
            country: address.country ?? null,
          },
          timestamp: loc.timestamp ?? Date.now(),
          label: formattedAddress,
        };
        console.log("Location set to", newLocation);
        setLocation(newLocation);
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
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={handleChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          returnKeyType="search"
          autoCorrect={false}
          autoComplete="off"
          spellCheck={false}
          importantForAutofill="no"
        />
        {value.length > 0 && (
          <Pressable onPress={handleClear} hitSlop={8}>
            <SymbolView
              name={{
                ios: "xmark.circle.fill",
                android: "cancel",
                web: "cancel",
              }}
              tintColor={colors.textMuted}
              size={18}
            />
          </Pressable>
        )}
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
      <CitySuggestions
        suggestions={suggestions}
        onSelect={handleSelectSuggestion}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    zIndex: 1,
  },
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
