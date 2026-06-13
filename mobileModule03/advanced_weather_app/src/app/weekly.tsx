import { useContext } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode } from "@/services/weather";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import { GlassView } from "expo-glass-effect";
import WeatherBackground from "@/components/background/WeatherBackground";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDate(iso: string): {
  dayName: string;
  day: number;
  month: string;
} {
  const date = new Date(iso + "T00:00:00");
  const dayName = DAY_NAMES[date.getDay()];
  const day = date.getDate();
  const month = date.toLocaleDateString(undefined, { month: "short" });
  return { dayName, day, month };
}

export default function WeeklyScreen() {
  const { location } = useContext(LocationContext);
  const { weather, isLoading, error } = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      <WeatherBackground />
      <View style={styles.content}>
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

            {/* Daily list */}
            <View style={styles.listCard}>
              <Text style={styles.listTitle}>7-day forecast</Text>

              {weather.daily.map((day, index) => {
                const { dayName, day: dayNum, month } = formatDate(day.date);
                return (
                  <View
                    key={day.date}
                    style={[
                      styles.dayRow,
                      index === weather.daily.length - 1 && styles.lastRow,
                    ]}
                  >
                    <View style={styles.dateBlock}>
                      <Text style={styles.dayName}>{dayName}</Text>
                      <Text style={styles.dayNum}>
                        {dayNum} {month}
                      </Text>
                    </View>
                    <WeatherSymbol
                      code={day.weather_code}
                      size={20}
                      tintColor={colors.primary}
                    />
                    <Text style={styles.dayDesc} numberOfLines={1}>
                      {weatherDecode(day.weather_code)}
                    </Text>
                    <Text style={styles.tempMin}>
                      {Math.round(day.temperature_2m_min)}°
                    </Text>
                    <Text style={styles.tempMax}>
                      {Math.round(day.temperature_2m_max)}°
                    </Text>
                  </View>
                );
              })}
            </View>
          </>
        ) : (
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyState}>
              Search for a city to see weather
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.four,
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

  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: Spacing.two,
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  dateBlock: {
    width: FontSizes.small * 4,
  },

  dayName: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
  },

  dayNum: {
    fontSize: FontSizes.xsmall,
    color: colors.textMuted,
  },

  dayDesc: {
    flex: 1,
    fontSize: FontSizes.small,
    color: colors.text,
  },

  tempMin: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.textMuted,
    textAlign: "right",
  },
  tempMax: {
    width: FontSizes.small * 2,
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "600",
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
