import { useContext, useMemo } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import GlassCard from "@/components/GlassCard";
import ScreenWrapper from "@/components/ScreenWrapper";
import HourlyChart from "@/components/HourlyChart";

function isToday(iso: string, currentTime: string): boolean {
  const localDate = currentTime.split("T")[0];
  return iso.startsWith(localDate);
}

export default function TodayScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);
  const insets = useSafeAreaInsets();

  const todayHours = useMemo(
    () =>
      weather
        ? weather.hourly.filter((h) => isToday(h.time, weather.current.time))
        : [],
    [weather],
  );

  return (
    <ScreenWrapper>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: insets.bottom + Spacing.three,
            paddingTop: insets.top + Spacing.three,
            paddingLeft: insets.left + Spacing.three,
            paddingRight: insets.right + Spacing.three,
          },
        ]}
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
              <GlassCard style={styles.locationCard}>
                <Text style={styles.locationName}>{location.address.city}</Text>
                <Text style={styles.detail}>
                  {location.address.region}, {location.address.country}
                </Text>
              </GlassCard>
            )}

            {/* Hourly chart */}
            <GlassCard style={styles.listCard}>
              <Text style={styles.listTitle}>Hourly forecast</Text>

              {todayHours.length === 0 ? (
                <Text style={styles.emptyState}>
                  No more hourly data for today
                </Text>
              ) : (
                <HourlyChart data={todayHours} />
              )}
            </GlassCard>
          </>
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
    overflow: "hidden",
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
