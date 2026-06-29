import { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { LocationContext } from "@/contexts/LocationContext";
import { WeatherContext } from "@/contexts/WeatherContext";
import { weatherDecode } from "@/services/weather";
import WeatherSymbol from "@/components/WeatherSymbol";
import LoadingShimmer from "@/components/LoadingShimmer";
import ErrorMessage from "@/components/ErrorMessage";
import GlassCard from "@/components/GlassCard";
import ScreenWrapper from "@/components/ScreenWrapper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import WeeklyChart from "@/components/WeeklyChart";
import { ScrollView } from "react-native";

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
  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper>
      <ScrollView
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

            {/* Weekly chart */}
            <GlassCard style={styles.chartCard}>
              <Text style={styles.listTitle}>Weekly range</Text>
              <WeeklyChart data={weather.daily} />
            </GlassCard>

            {/* Daily list */}
            <GlassCard style={styles.listCard}>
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
                    <WeatherSymbol code={day.weather_code} size={20} />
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
  content: {
    gap: Spacing.four,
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

  chartCard: {
    borderRadius: BorderRadius.large,
    overflow: "hidden",
    padding: Spacing.three,
    paddingBottom: Spacing.two,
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
