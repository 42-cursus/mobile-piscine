import { useContext, useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode } from "@/services/weather";
import WindArrow from "@/components/WindArrow";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";
import WeatherBackground from "@/components/background/WeatherBackground";

function formatHour(iso: string): string {
  // API returns local time like "2026-06-10T14:00" — extract directly
  // to avoid timezone parsing issues with new Date()
  const timePart = iso.split("T")[1];
  return timePart.slice(0, 5);
}

function isToday(iso: string, currentTime: string): boolean {
  // Use the API's own current time (location-local timezone) instead of
  // the device clock, so the comparison works regardless of where you are.
  const localDate = currentTime.split("T")[0];
  return iso.startsWith(localDate);
}

export default function TodayScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  const todayHours = useMemo(
    () =>
      weather
        ? weather.hourly.filter((h) => isToday(h.time, weather.current.time))
        : [],
    [weather],
  );

  return (
    <View style={styles.wrapper}>
      <WeatherBackground />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {isLoading ? (
          <View style={styles.emptyBlock}>
            <LoadingShimmer />
          </View>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weather ? (
          <>
            {/* Location header */}
            {location && (
              <GlassView style={styles.locationCard}>
                <Text style={styles.locationName}>{location.address.city}</Text>
                <Text style={styles.detail}>
                  {location.address.region}, {location.address.country}
                </Text>
              </GlassView>
            )}

            {/* Hourly list */}
            <View style={styles.listCard}>
              <Text style={styles.listTitle}>Hourly forecast</Text>

              {todayHours.length === 0 && (
                <Text style={styles.emptyState}>
                  No more hourly data for today
                </Text>
              )}

              {todayHours.map((hour, index) => (
                <View
                  key={hour.time}
                  style={[
                    styles.hourRow,
                    index === todayHours.length - 1 && styles.lastRow,
                  ]}
                >
                  <Text style={styles.hourTime}>{formatHour(hour.time)}</Text>
                  <WeatherSymbol
                    code={hour.weather_code}
                    size={20}
                    tintColor={colors.primary}
                  />
                  <Text style={styles.hourTemp}>
                    {Math.round(hour.temperature_2m)}°
                  </Text>
                  <Text style={styles.hourDesc} numberOfLines={1}>
                    {weatherDecode(hour.weather_code)}
                  </Text>
                  <Text style={styles.hourWind}>
                    {hour.wind_speed_10m} km/h
                  </Text>
                  <WindArrow degrees={hour.wind_direction_10m} size={16} />
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyState}>
              Search for a city to see weather
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  content: {
    padding: Spacing.three,
    gap: Spacing.four,
    flexGrow: 1,
  },

  locationCard: {
    borderRadius: BorderRadius.large,
    padding: Spacing.three,
    alignItems: "center",
  },

  locationName: {
    fontSize: FontSizes.large,
    color: colors.text,
    fontWeight: "600",
  },

  detail: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },

  listCard: {
    backgroundColor: Platform.OS === "ios" ? undefined : colors.backgroundLight,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    padding: Spacing.three,
  },

  listTitle: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: Spacing.three,
  },

  hourRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: Spacing.two,
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  hourTime: {
    width: FontSizes.small * 3,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    fontWeight: "500",
  },

  hourTemp: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
    textAlign: "right",
  },

  hourDesc: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.text,
  },

  hourWind: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "right",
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
