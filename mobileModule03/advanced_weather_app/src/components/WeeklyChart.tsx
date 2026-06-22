import { useMemo, useState } from "react";
import {
  View,
  StyleSheet,
  useWindowDimensions,
  LayoutChangeEvent,
} from "react-native";
import Svg, {
  G,
  Path,
  Line,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
import { colors, Spacing } from "@/constants/theme";
import type { DailyWeather } from "@/services/weather";

interface Props {
  data: DailyWeather[];
}

const HIGH = colors.weatherSun;
const LOW = colors.weatherRain;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const s = 0.3;
    d += ` C ${p1.x + (p2.x - p0.x) * s} ${p1.y + (p2.y - p0.y) * s}, ${p2.x - (p3.x - p1.x) * s} ${p2.y - (p3.y - p1.y) * s}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function toBand(
  highs: { x: number; y: number }[],
  lows: { x: number; y: number }[],
): string {
  if (highs.length < 2) return "";
  const fwd = toPath(highs);
  const rev = [...lows]
    .reverse()
    .map((p) => `${p.x} ${p.y}`)
    .join(" L ");
  return `${fwd} L ${rev} Z`;
}

export default function WeeklyChart({ data }: Props) {
  const { height: screenHeight } = useWindowDimensions();
  const [containerWidth, setContainerWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) =>
    setContainerWidth(e.nativeEvent.layout.width);

  const paddingTop = Spacing.three;
  const paddingRight = Spacing.three;
  const paddingBottom = Spacing.five;
  const paddingLeft = Spacing.five;
  const chartHeight = containerWidth
    ? Math.round(Math.min(containerWidth * 0.55, screenHeight * 0.35))
    : 0;

  const plotWidth = containerWidth
    ? containerWidth - paddingLeft - paddingRight
    : 0;

  const { highs, lows, gridRows } = useMemo(() => {
    if (!data.length) return { highs: [], lows: [], gridRows: [] };
    const all = data.flatMap((d) => [
      d.temperature_2m_max,
      d.temperature_2m_min,
    ]);
    const minTemp = Math.min(...all);
    const maxTemp = Math.max(...all);
    const tempRange = Math.max(maxTemp - minTemp, 1);
    const xStep = data.length > 1 ? plotWidth / (data.length - 1) : 0;
    const plotHeight = chartHeight - paddingTop - paddingBottom;

    const highPoints = data.map((d, i) => ({
      x: paddingLeft + xStep * i,
      y:
        paddingTop +
        ((maxTemp - d.temperature_2m_max) / tempRange) * plotHeight,
    }));
    const lowPoints = data.map((d, i) => ({
      x: paddingLeft + xStep * i,
      y:
        paddingTop +
        ((maxTemp - d.temperature_2m_min) / tempRange) * plotHeight,
    }));

    const gridSections = 4;
    const rows = Array.from({ length: gridSections + 1 }, (_, i) => ({
      y: paddingTop + (plotHeight / gridSections) * i,
      label: `${Math.round(maxTemp - ((maxTemp - minTemp) / gridSections) * i)}°`,
    }));

    return { highs: highPoints, lows: lowPoints, gridRows: rows };
  }, [data, plotWidth, paddingLeft, paddingTop, chartHeight, paddingBottom]);

  if (!data.length) return null;

  return (
    <View style={styles.wrapper} onLayout={onLayout}>
      {containerWidth > 0 && (
        <Svg width={containerWidth} height={chartHeight}>
          <Defs>
            <LinearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={HIGH} stopOpacity={0.1} />
              <Stop offset="1" stopColor={LOW} stopOpacity={0.1} />
            </LinearGradient>
          </Defs>

          {gridRows.map((r, i) => (
            <G key={i}>
              <Line
                x1={paddingLeft}
                y1={r.y}
                x2={paddingLeft + plotWidth}
                y2={r.y}
                stroke="#d0d0d030"
                strokeWidth={1}
              />
              <SvgText
                x={paddingLeft - 6}
                y={r.y + 4}
                fontSize={12}
                fill="#8E8E93"
                textAnchor="end"
              >
                {r.label}
              </SvgText>
            </G>
          ))}

          <Path d={toBand(highs, lows)} fill="url(#bandGrad)" />
          <Path d={toPath(highs)} fill="none" stroke={HIGH} strokeWidth={2} />
          <Path d={toPath(lows)} fill="none" stroke={LOW} strokeWidth={2} />

          {data.map((d, i) => (
            <SvgText
              key={d.date}
              x={
                paddingLeft +
                (data.length > 1 ? plotWidth / (data.length - 1) : 0) * i
              }
              y={chartHeight - 4}
              fontSize={12}
              fill="#8E8E93"
              textAnchor="middle"
            >
              {DAYS[new Date(d.date + "T00:00:00").getDay()]}
            </SvgText>
          ))}
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
  },
});
