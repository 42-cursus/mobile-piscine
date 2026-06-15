import { useMemo } from "react";
import { View, StyleSheet, ScrollView, Text } from "react-native";
import Svg from "react-native-svg";
import WeatherSymbol from "./WeatherSymbol";
import WindArrow from "./WindArrow";
import { Spacing, colors } from "@/constants/theme";
import type { HourlyWeather } from "@/services/weather";

const COL_W = 72;
const CHART_H = 280;

const HOUR_TOP = 14;
const WIND_BOTTOM = 16;

const ICON_SIZE = 24;
const ICON_TO_TEMP_GAP = 6;
const TEMP_FONT_SIZE = 16;

interface Props {
  data: HourlyWeather[];
}

export default function HourlyChart({ data }: Props) {
  const { minTemp, maxTemp } = useMemo(() => {
    if (data.length === 0) return { minTemp: 0, maxTemp: 30 };

    const temps = data.map((h) => h.temperature_2m);

    return {
      minTemp: Math.min(...temps),
      maxTemp: Math.max(...temps),
    };
  }, [data]);

  const range = maxTemp - minTemp || 1;

  function tempY(temp: number): number {
    const TEMP_TOP = 95;
    const TEMP_H = 115;
    return TEMP_TOP + ((maxTemp - temp) / range) * TEMP_H;
  }

  if (data.length === 0) return null;

  const totalW = data.length * COL_W + Spacing.three * 2;

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={[styles.chart, { width: totalW, height: CHART_H }]}>
          <Svg
            width={totalW}
            height={CHART_H}
            style={StyleSheet.absoluteFillObject}
          />

          {data.map((hour, i) => {
            const cx = Spacing.three + i * COL_W + COL_W / 2;
            const ty = tempY(hour.temperature_2m);

            const hourLabel = hour.time.split("T")[1]?.slice(0, 2) ?? "--";
            const isNight = hour.is_day === 0;

            const tempTop = ty;
            const iconTop = tempTop - ICON_SIZE - ICON_TO_TEMP_GAP;

            return (
              <View
                key={hour.time}
                pointerEvents="none"
                style={[
                  styles.column,
                  {
                    left: cx - COL_W / 2,
                    width: COL_W,
                    height: CHART_H,
                  },
                ]}
              >
                <Text style={styles.hour}>{hourLabel}</Text>

                <View
                  style={[
                    styles.iconWrap,
                    {
                      top: iconTop,
                      width: ICON_SIZE,
                      height: ICON_SIZE,
                    },
                  ]}
                >
                  <WeatherSymbol
                    code={hour.weather_code}
                    size={ICON_SIZE}
                    isNight={isNight}
                  />
                </View>

                <Text
                  style={[
                    styles.temp,
                    {
                      top: tempTop,
                    },
                  ]}
                >
                  {Math.round(hour.temperature_2m)}°
                </Text>

                <View style={styles.windWrap}>
                  <WindArrow
                    degrees={hour.wind_direction_10m}
                    size={14}
                    color={colors.textMuted}
                  />
                  <Text style={styles.windText}>
                    {Math.round(hour.wind_speed_10m)} km/h
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -Spacing.three,
  },
  chart: {
    paddingHorizontal: Spacing.three,
    position: "relative",
  },
  column: {
    position: "absolute",
    top: 0,
    alignItems: "center",
  },
  hour: {
    position: "absolute",
    top: HOUR_TOP,
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: "500",
  },
  iconWrap: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  temp: {
    position: "absolute",
    fontSize: TEMP_FONT_SIZE,
    color: colors.text,
    fontWeight: "700",
  },
  windWrap: {
    position: "absolute",
    bottom: WIND_BOTTOM,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  windText: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
