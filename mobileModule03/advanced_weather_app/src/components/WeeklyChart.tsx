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
 * The tension factor (0.25) controls how tightly the curve bends — lower = looser,
 * higher = tighter. 0.25 produces a smooth natural-looking temperature curve.
 */
function toPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return "";
  let pathData = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const previousPoint = points[Math.max(0, i - 1)];
    const currentPoint = points[i];
    const nextPoint = points[i + 1];
    const pointAfterNext = points[Math.min(points.length - 1, i + 2)];
    const tension = 0.25;
    pathData += ` C ${currentPoint.x + (nextPoint.x - previousPoint.x) * tension} ${currentPoint.y + (nextPoint.y - previousPoint.y) * tension}, ${nextPoint.x - (pointAfterNext.x - currentPoint.x) * tension} ${nextPoint.y - (pointAfterNext.y - currentPoint.y) * tension}, ${nextPoint.x} ${nextPoint.y}`;
  }
  return pathData;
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
  const forward = toPath(highs);
  const reversed = [...lows]
    .reverse()
    .map((point) => `${point.x} ${point.y}`)
    .join(" L ");
  return `${forward} L ${reversed} Z`;
}

/**
 * WeeklyChart renders a dual-line SVG chart comparing daily high and low temperatures
 * across 7 days, with a filled gradient band between the two curves.
 *
 * **Coordinate system:**
 * The chart has three nested spaces:
 * - Container: measured via `onLayout` so it works in portrait AND landscape
 * - SVG canvas: `containerWidth` × `svgHeight`
 * - Drawing area: inner rectangle after subtracting padding (left for Y-labels,
 *   top/bottom margins) — `drawingAreaWidth` × `drawingAreaHeight`
 *
 * **Layout constants derived from theme:**
 * - `paddingLeft` (Spacing.five = 32px) — room for Y-axis ° labels
 * - `paddingTop` (Spacing.three = 16px) — space above the highest data point
 * - `paddingBottom` (Spacing.five = 32px) — space for weekday labels at the bottom
 * - `paddingRight` (Spacing.three = 16px) — right edge breathing room
 *
 * **Y-axis mapping:**
 * SVG's origin is top-left, so higher temperatures produce smaller Y values.
 * `y = paddingTop + ((maxTemp - temp) / tempSpan) * drawingAreaHeight`
 * Starting from `paddingTop`, each degree maps to `drawingAreaHeight / tempSpan` pixels,
 * hotter = higher up (smaller numeric Y).
 *
 * **X-axis mapping:**
 * Days are evenly spaced across the drawing area.
 * `x = paddingLeft + columnSpacing * index`
 * where `columnSpacing = drawingAreaWidth / (days.length - 1)`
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
  const svgHeight = containerWidth
    ? Math.round(Math.min(containerWidth * 0.55, screenHeight * 0.35))
    : 0;

  const drawingAreaWidth = containerWidth
    ? containerWidth - paddingLeft - paddingRight
    : 0;

  const {
    maxTemperaturePoints: highs,
    minTemperaturePoints: lows,
    gridLines,
  } = useMemo(() => {
    if (!data.length)
      return {
        maxTemperaturePoints: [],
        minTemperaturePoints: [],
        gridLines: [],
      };
    const allTemperatures = data.flatMap((daily) => [
      daily.temperature_2m_max,
      daily.temperature_2m_min,
    ]);
    const minTemp = Math.min(...allTemperatures);
    const maxTemp = Math.max(...allTemperatures);
    const tempSpan = Math.max(maxTemp - minTemp, 1);
    const columnSpacing =
      data.length > 1 ? drawingAreaWidth / (data.length - 1) : 0;
    const drawingAreaHeight = svgHeight - paddingTop - paddingBottom;

    const maxTemperatureCoordinates = data.map((daily, index) => ({
      x: paddingLeft + columnSpacing * index,
      y:
        paddingTop +
        ((maxTemp - daily.temperature_2m_max) / tempSpan) * drawingAreaHeight,
    }));
    const minTemperatureCoordinates = data.map((daily, index) => ({
      x: paddingLeft + columnSpacing * index,
      y:
        paddingTop +
        ((maxTemp - daily.temperature_2m_min) / tempSpan) * drawingAreaHeight,
    }));

    const numberOfGridSections = 4;
    const gridData = Array.from(
      { length: numberOfGridSections + 1 },
      (_, index) => ({
        y: paddingTop + (drawingAreaHeight / numberOfGridSections) * index,
        label: `${Math.round(maxTemp - ((maxTemp - minTemp) / numberOfGridSections) * index)}°`,
      }),
    );

    return {
      maxTemperaturePoints: maxTemperatureCoordinates,
      minTemperaturePoints: minTemperatureCoordinates,
      gridLines: gridData,
    };
  }, [
    data,
    drawingAreaWidth,
    paddingLeft,
    paddingTop,
    svgHeight,
    paddingBottom,
  ]);

  if (!data.length) return null;

  return (
    <View style={styles.wrapper} onLayout={onLayout}>
      {containerWidth > 0 && (
        <Svg width={containerWidth} height={svgHeight}>
          <Defs>
            <LinearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={HIGH} stopOpacity={0.1} />
              <Stop offset="1" stopColor={LOW} stopOpacity={0.1} />
            </LinearGradient>
          </Defs>

          {gridLines.map((gridLine, index) => (
            <G key={index}>
              <Line
                x1={paddingLeft}
                y1={gridLine.y}
                x2={paddingLeft + drawingAreaWidth}
                y2={gridLine.y}
                stroke={colors.border}
                strokeWidth={1}
              />
              <SvgText
                x={paddingLeft - 6}
                y={gridLine.y + 4}
                fontSize={12}
                fill={colors.text}
                textAnchor="end"
              >
                {gridLine.label}
              </SvgText>
            </G>
          ))}

          <Path d={toBand(highs, lows)} fill="url(#bandGrad)" />
          <Path d={toPath(highs)} fill="none" stroke={HIGH} strokeWidth={2} />
          <Path d={toPath(lows)} fill="none" stroke={LOW} strokeWidth={2} />

          {data.map((daily, index) => (
            <SvgText
              key={daily.date}
              x={
                paddingLeft +
                (data.length > 1 ? drawingAreaWidth / (data.length - 1) : 0) *
                  index
              }
              y={svgHeight - 4}
              fontSize={12}
              fill={colors.textMuted}
              textAnchor="middle"
            >
              {DAYS[new Date(daily.date + "T00:00:00").getDay()]}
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
