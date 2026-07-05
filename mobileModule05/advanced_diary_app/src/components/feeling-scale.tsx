import { useId } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Path,
  RadialGradient,
  Stop,
} from "react-native-svg";

import { BorderRadius, colors, Spacing } from "@/constants/theme";

export type FeelingKey =
  | "very_sad"
  | "sad"
  | "neutral"
  | "happy"
  | "very_happy";

export const FEELINGS: { key: FeelingKey; color: string }[] = [
  { key: "very_sad", color: "#ef4444" },
  { key: "sad", color: "#8b5cf6" },
  { key: "neutral", color: "#3b82f6" },
  { key: "happy", color: "#eab308" },
  { key: "very_happy", color: "#22c55e" },
];

const BY_KEY = new Map(FEELINGS.map((f) => [f.key, f]));
const FALLBACK = FEELINGS[2];

export function feelingColor(key: string): string {
  return (BY_KEY.get(key as FeelingKey) ?? FALLBACK).color;
}

type Shape = { half: number; depth: number; smile: boolean | null };

// smile: true = ∪ (happy), false = ∩ (sad), null = straight (neutral)
const SHAPES: Record<FeelingKey, Shape> = {
  very_sad: { half: 0.2, depth: 0.2, smile: false },
  sad: { half: 0.2, depth: 0.1, smile: false },
  neutral: { half: 0.2, depth: 0, smile: null },
  happy: { half: 0.2, depth: 0.1, smile: true },
  very_happy: { half: 0.2, depth: 0.2, smile: true },
};

const MOUTH = colors.textSecondary;

export function FeelingDot({
  level,
  size = 24,
}: {
  level: string;
  size?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const f = BY_KEY.get(level as FeelingKey) ?? FALLBACK;
  const s = SHAPES[f.key] ?? SHAPES.neutral;

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2;
  const my = cy + size * 0.12;
  const half = size * s.half;
  const depth = size * s.depth;
  const gradId = `g-${uid}`;

  const mouth =
    s.smile === null
      ? `M ${cx - half} ${my} L ${cx + half} ${my}`
      : `M ${cx - half} ${my} Q ${cx} ${my + (s.smile ? depth : -depth)} ${cx + half} ${my}`;

  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id={gradId} cx="50%" cy="42%" r="60%">
          <Stop offset="0%" stopColor={f.color} stopOpacity="0.9" />
          <Stop offset="50%" stopColor={f.color} stopOpacity="0.75" />
          <Stop offset="100%" stopColor={f.color} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Circle cx={cx} cy={cy} r={r} fill={`url(#${gradId})`} />

      <Path
        d={mouth}
        stroke={MOUTH}
        strokeWidth={size * 0.055}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

export function FeelingPicker({
  value,
  onChange,
}: {
  value: FeelingKey;
  onChange: (k: FeelingKey) => void;
}) {
  return (
    <View style={styles.row}>
      {FEELINGS.map((f) => {
        const selected = value === f.key;
        return (
          <Pressable
            key={f.key}
            onPress={() => onChange(f.key)}
            style={[
              styles.slot,
              selected && { borderColor: f.color, borderWidth: 2 },
            ]}
            hitSlop={6}
          >
            <FeelingDot level={f.key} size={34} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  slot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.two,
    borderRadius: BorderRadius.full,
    marginHorizontal: 2,
  },
});
