import { useContext } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext, LocationData } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode, WeatherData } from "@/services/weather";
import WindArrow from "@/components/WindArrow";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import GlassCard from "@/components/GlassCard";
import ScreenWrapper from "@/components/ScreenWrapper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
          isNight={!weather.current.is_day}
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

  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingBottom: insets.bottom + Spacing.three,
          paddingTop: insets.top + Spacing.three,
          paddingLeft: insets.left + Spacing.three,
          paddingRight: insets.right + Spacing.three,
        }}
      >
        {isLoading ? (
          <View style={styles.emptyBlock}>
            <LoadingShimmer />
          </View>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weather ? (
          <GlassCard style={styles.glassCard}>
            <WeatherCard weather={weather} location={location} />
          </GlassCard>
        ) : (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyState}>
              Search for a city to see weather
            </Text>
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  glassCard: {
    borderRadius: BorderRadius.xlarge,
    padding: Spacing.five,
    overflow: "hidden",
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
