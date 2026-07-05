import { FEELINGS, type FeelingKey } from "@/constants/feelings";
import type { DiaryEntry } from "@/types/diary";

export type FeelingStat = {
  key: FeelingKey;
  label: string;
  color: string;
  count: number;
  pct: number; // 0..100, integer
};

export type DiaryStats = {
  total: number;
  thisMonth: number;
  lastEntryDate: string | null; // ISO YYYY-MM-DD or null
  feelings: FeelingStat[]; // all 5, count desc then FEELINGS order
};

export function computeStats(
  entries: DiaryEntry[],
  today = new Date(),
): DiaryStats {
  const total = entries.length;
  const counts = new Map<FeelingKey, number>(FEELINGS.map((f) => [f.key, 0]));
  const ym = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  let thisMonth = 0;
  let lastEntryDate: string | null = null;

  for (const e of entries) {
    const k = e.feeling as FeelingKey;
    counts.set(k, (counts.get(k) ?? 0) + 1);
    if (e.entry_date.startsWith(ym)) thisMonth += 1;
    if (lastEntryDate === null || e.entry_date > lastEntryDate) {
      lastEntryDate = e.entry_date;
    }
  }

  const feelings: FeelingStat[] = FEELINGS.map((f) => {
    const count = counts.get(f.key) ?? 0;
    return {
      key: f.key,
      label: f.label,
      color: f.color,
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  }).sort(
    (a, b) =>
      b.count - a.count ||
      FEELINGS.findIndex((x) => x.key === a.key) -
        FEELINGS.findIndex((x) => x.key === b.key),
  );

  return { total, thisMonth, lastEntryDate, feelings };
}

