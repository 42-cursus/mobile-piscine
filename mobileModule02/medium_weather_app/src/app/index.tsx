import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import WeatherSymbol from "@/components/WeatherSymbol";
import { GlassView } from "expo-glass-effect";

export default function CurrentlyScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading } = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      {location && (
        <GlassView style={styles.glass}>
          <Text style={styles.locationName}>{location.address.city}</Text>
          <Text style={styles.detail}>
            {location.address.region}, {location.address.country}
          </Text>
        </GlassView>
      )}

      {weather && (
        <>
          <WeatherSymbol
            code={weather.current.weather_code}
            size={80}
            tintColor={colors.primary}
          />
          <Text style={styles.temperature}>
            {weather.current.temperature_2m}°C
          </Text>
          <Text style={styles.description}>
            {/*{weatherDecode(weather.current.weather_code)}*/}
          </Text>
          <Text style={styles.detail}>
            Wind: {weather.current.wind_speed_10m} km/h
          </Text>
          <Text style={styles.detail}>
            Feels like: {weather.current.apparent_temperature}°C
          </Text>
        </>
      )}
      {!weather && !isLoading && (
        <Text style={styles.detail}>Search for a city to see weather</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.two,
    alignItems: "center",
    backgroundColor: colors.background,
    gap: Spacing.four,
  },

  glass: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: BorderRadius.large,
    padding: Spacing.two,
  },

  locationContainer: {
    alignItems: "center",
  },
  locationName: {
    fontSize: FontSizes.large,
    color: colors.text,
  },
  detail: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },
  temperature: {
    fontSize: FontSizes.xxlarge,
    color: colors.text,
  },
  description: {
    fontSize: FontSizes.medium,
    color: colors.textMuted,
    marginTop: Spacing.two,
  },
});
