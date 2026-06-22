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

/**
 * Converts an array of points into an SVG path string with smooth cubic bezier curves.
 *
 * Uses Catmull-Rom to cubic Bezier conversion. For each segment between two points,
 * control points are computed from the neighbouring points' slopes, creating a curve
 * that passes through every point (no sharp corners).
 *
 * @param pts - Array of `{x, y}` coordinates (require at least 2 points)
 * @returns SVG path `d` attribute string like `"M x0 y0 C cx1 cy1 cx2 cy2 x1 y1 ..."`
 *
 * Edge case: fewer than 2 points returns empty string (no path to draw).
 *
 * The tension factor (0.3) controls how tightly the curve bends — lower = looser,
 * higher = tighter. 0.3 produces a smooth natural-looking temperature curve.
 */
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

/**
 * Creates a closed SVG polygon path representing the filled band between the high
 * and low temperature curves.
 *
 * Traces the high curve forward, then the low curve in reverse, and closes with `Z`.
 * This produces a single continuous shape that fills the area between the two lines.
 * The gradient fill (`fill="url(#bandGrad)"`) fades from orange (top/high) to blue
 * (bottom/low), making the daily temperature range visually scannable.
 *
 * @param highs - Array of `{x, y}` coordinates for max temperature line
 * @param lows - Array of `{x, y}` coordinates for min temperature line
 * @returns SVG path `d` string or empty string if fewer than 2 points
 *
 * Edge case: if highs/lows have fewer than 2 points, returns empty string (no band).
 * Works regardless of which curve is above the other — the gradient naturally handles
 * any crossing.
 */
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

/**
 * WeeklyChart renders a dual-line SVG chart comparing daily high and low temperatures
 * across 7 days, with a filled gradient band between the two curves.
 *
 * **Coordinate system:**
 * The chart has three nested spaces:
 * - Container: measured via `onLayout` so it works in portrait AND landscape
 * - SVG canvas: full container width, height capped by both width and screen height
 * - Plot area: inner rectangle after subtracting padding (left for Y-labels, top/bottom margins)
 *
 * **Layout constants derived from theme:**
 * - `paddingLeft` (Spacing.five = 32px) — room for Y-axis ° labels
 * - `paddingTop` (Spacing.three = 16px) — space above the highest data point
 * - `paddingBottom` (Spacing.five = 32px) — space for weekday labels at the bottom
 * - `paddingRight` (Spacing.three = 16px) — right edge breathing room
 *
 * **Y-axis mapping:**
 * SVG's origin is top-left, so higher temperatures produce smaller Y values.
 * `y = paddingTop + ((maxTemp - temp) / tempRange) * plotHeight`
 * Starting from `paddingTop`, each degree maps to `plotHeight / tempRange` pixels,
 * and hotter = higher (smaller numeric Y).
 *
 * **X-axis mapping:**
 * Days are evenly spaced across the plot width.
 * `x = paddingLeft + xStep * i` where `xStep = plotWidth / (days.length - 1)`
 *
 * @param data - Array of `DailyWeather` objects (expects 7 days)
 */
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
