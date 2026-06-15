import { memo, useMemo, useCallback } from "react";
import { View, StyleSheet, Text, FlatList } from "react-native";
import WeatherSymbol from "./WeatherSymbol";
import WindArrow from "./WindArrow";
import { Spacing, colors } from "@/constants/theme";
import type { HourlyWeather } from "@/services/weather";

const COL_W = 64;
const CHART_H = 320;

const HOUR_TOP = 14;
const WIND_BOTTOM = 16;

const ICON_SIZE = 24;
const ICON_TO_TEMP_GAP = 6;
const TEMP_FONT_SIZE = 16;

const TEMP_TOP = 72;
const TEMP_H = 115;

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

  if (data.length === 0) return null;

  const renderItem = useCallback(
    ({ item }: { item: HourlyWeather }) => {
      const temperatureY =
        TEMP_TOP + ((maxTemp - item.temperature_2m) / range) * TEMP_H;
      return (
        <HourlyRow
          time={item.time}
          temperature={item.temperature_2m}
          weatherCode={item.weather_code}
          windDirection={item.wind_direction_10m}
          windSpeed={item.wind_speed_10m}
          isNight={!item.is_day}
          temperatureY={temperatureY}
        />
      );
    },
    [maxTemp, range],
  );

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.time}
        renderItem={renderItem}
        getItemLayout={(_, index) => ({
          length: COL_W,
          offset: COL_W * index,
          index,
        })}
        contentContainerStyle={styles.content}
        initialNumToRender={Math.ceil(350 / COL_W) + 2}
        windowSize={1}
      />
    </View>
  );
}

interface HourlyRowProps {
  time: string;
  temperature: number;
  weatherCode: number;
  windDirection: number;
  windSpeed: number;
  isNight: boolean;
  temperatureY: number;
}

const HourlyRow = memo(function HourlyRow({
  time,
  temperature,
  weatherCode,
  windDirection,
  windSpeed,
  isNight,
  temperatureY,
}: HourlyRowProps) {
  const hourLabel = time.split("T")[1]?.slice(0, 2) ?? "--";
  const iconTop = temperatureY - ICON_SIZE - ICON_TO_TEMP_GAP;

  return (
    <View style={styles.column}>
      <Text style={styles.hour}>{hourLabel}</Text>
      <View
        style={[
          styles.iconWrap,
          { top: iconTop, width: ICON_SIZE, height: ICON_SIZE },
        ]}
      >
        <WeatherSymbol code={weatherCode} size={ICON_SIZE} isNight={isNight} />
      </View>
      <Text style={[styles.temp, { top: temperatureY }]}>
        {Math.round(temperature)}°
      </Text>
      <View style={styles.windWrap}>
        <WindArrow degrees={windDirection} size={14} color={colors.textMuted} />
        <Text style={styles.windText}>{Math.round(windSpeed)} km/h</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -Spacing.four,
  },
  content: {
    paddingHorizontal: Spacing.three,
  },
  column: {
    width: COL_W,
    height: CHART_H,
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
    alignItems: "center",
    gap: 4,
  },
  windText: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
