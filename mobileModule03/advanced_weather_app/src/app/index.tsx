import { useContext } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode, WeatherData } from "@/services/weather";
import WindArrow from "@/components/WindArrow";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";
import WeatherBackground from "@/components/background/WeatherBackground";

function Separator() {
  return <Text style={styles.separator}>— — — — —</Text>;
}

function WeatherCard({
  weather,
  location,
}: {
  weather: WeatherData;
  location: LocationData | null;
}) {
  return (
    <View style={styles.cardContent}>
      {/* Hero temp */}
      <Text style={styles.temp}>
        {Math.round(weather.current.temperature_2m)}°
      </Text>

      {/* Icon + description inline */}
      <View style={styles.iconRow}>
        <WeatherSymbol
          code={weather.current.weather_code}
          size={28}
          tintColor={colors.primary}
        />
        <Text style={styles.description}>
          {weatherDecode(weather.current.weather_code)}
        </Text>
      </View>

      <Separator />

      {/* Details */}
      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Feels like</Text>
          <Text style={styles.detailValue}>
            {Math.round(weather.current.apparent_temperature)}°C
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Wind</Text>
          <Text style={styles.detailValue}>
            {weather.current.wind_speed_10m} km/h
          </Text>
          <WindArrow degrees={weather.current.wind_direction_10m} />
        </View>
      </View>

      <Separator />

      {/* Location */}
      {location && (
        <Text style={styles.location}>
          {location.address.city}
          {location.address.region && `, ${location.address.region}`}
          {location.address.country && `, ${location.address.country}`}
        </Text>
      )}
    </View>
  );
}

export default function CurrentlyScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      <WeatherBackground />
      {isLoading ? (
        <View style={styles.emptyBlock}>
          <LoadingShimmer />
        </View>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : weather ? (
        Platform.OS === "ios" ? (
          <GlassView style={styles.glassCard}>
            <WeatherCard weather={weather} location={location} />
          </GlassView>
        ) : (
          <View style={styles.flatCard}>
            <WeatherCard weather={weather} location={location} />
          </View>
        )
      ) : (
        <View style={styles.emptyBlock}>
          <Text style={styles.emptyState}>
            Search for a city to see weather
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
    justifyContent: "center",
  },

  glassCard: {
    borderRadius: BorderRadius.xlarge,
    padding: Spacing.five,
    overflow: "hidden",
  },

  flatCard: {
    borderRadius: BorderRadius.xlarge,
    padding: Spacing.five,
    backgroundColor: colors.backgroundLight,
  },

  cardContent: {
    alignItems: "center",
    gap: Spacing.four,
  },

  temp: {
    fontSize: 120,
    fontWeight: "300",
    color: colors.text,
    letterSpacing: -4,
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },

  description: {
    fontSize: FontSizes.medium,
    color: colors.text,
  },

  separator: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    letterSpacing: 6,
    opacity: 0.5,
  },

  details: {
    gap: Spacing.three,
    width: "100%",
    paddingHorizontal: Spacing.four,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  detailLabel: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "500",
  },

  location: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },

  emptyBlock: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "center",
  },
});
