export type FeelingKey =
  | "very_sad"
  | "sad"
  | "neutral"
  | "happy"
  | "very_happy";

export const FEELINGS: { key: FeelingKey; color: string; label: string }[] = [
  { key: "very_sad", color: "#ef4444", label: "Very sad" },
  { key: "sad", color: "#8b5cf6", label: "Sad" },
  { key: "neutral", color: "#3b82f6", label: "Neutral" },
  { key: "happy", color: "#eab308", label: "Happy" },
  { key: "very_happy", color: "#22c55e", label: "Very happy" },
];

const BY_KEY = new Map(FEELINGS.map((f) => [f.key, f]));
const FALLBACK = FEELINGS[2];

export function feelingColor(key: string): string {
  return (BY_KEY.get(key as FeelingKey) ?? FALLBACK).color;
}

export function feelingLabel(key: string): string {
  return (BY_KEY.get(key as FeelingKey) ?? FALLBACK).label;
}