import { supabase } from "@/lib/supabase";
import {
  computeStats,
  type DiaryStats,
  type FeelingStat,
} from "@/lib/stats";
import type { DiaryEntry, NewEntry } from "@/types/diary";

export { computeStats, type DiaryStats, type FeelingStat };
export type { DiaryEntry, NewEntry };

export async function listEntries(): Promise<DiaryEntry[]> {
  const { data, error } = await supabase
    .from("diary_entries")
    .select("*")
    .order("entry_date", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as DiaryEntry[];
}

export async function getEntry(id: string): Promise<DiaryEntry | null> {
  const { data, error } = await supabase
    .from("diary_entries")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return (data as DiaryEntry) ?? null;
}

export async function createEntry(input: NewEntry): Promise<DiaryEntry> {
  const { data, error } = await supabase
    .from("diary_entries")
    .insert(input)
    .select()
    .single();
  if (error) throw error;
  return data as DiaryEntry;
}

export async function deleteEntry(id: string): Promise<void> {
  const { error } = await supabase.from("diary_entries").delete().eq("id", id);
  if (error) throw error;
}

export function todayISO(): string {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function formatEntryDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}