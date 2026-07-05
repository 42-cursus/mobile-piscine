import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { SymbolView } from "expo-symbols";
import Calendar from "react-native-calendars/src/calendar";
import type { DateData, MarkedDates } from "react-native-calendars/src/types";

import { ThemedText } from "@/components/themed-text";
import { DiaryCard } from "@/components/diary-card";
import { feelingColor } from "@/constants/feelings";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { listEntries, todayISO, type DiaryEntry } from "@/lib/diary";

export default function DiaryScreen() {
  const [entries, setEntries] = useState<DiaryEntry[] | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selected, setSelected] = useState(todayISO());

  const load = useCallback(async () => {
    try {
      setEntries(await listEntries());
    } catch {
      setEntries([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const marked = useMemo<MarkedDates>(() => {
    if (!entries) return {};
    const m: MarkedDates = {};
    const byDate = new Map<string, Set<string>>();
    for (const e of entries) {
      const set = byDate.get(e.entry_date) ?? new Set<string>();
      set.add(e.feeling);
      byDate.set(e.entry_date, set);
    }
    for (const [date, feelings] of byDate) {
      const dots = [...feelings]
        .slice(0, 4)
        .map((f, i) => ({ key: `${date}-${i}`, color: feelingColor(f) }));
      m[date] = { marked: true, dots };
    }
    m[selected] = {
      ...(m[selected] ?? {}),
      selected: true,
      selectedColor: colors.accent,
    };
    return m;
  }, [entries, selected]);

  const filtered = useMemo(
    () => (entries ?? []).filter((e) => e.entry_date === selected),
    [entries, selected],
  );

  const loading = entries == null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <FlatList
          data={filtered}
          keyExtractor={(e) => e.id}
          ListHeaderComponent={
            <Calendar
              current={selected}
              markedDates={marked}
              markingType="multi-dot"
              onDayPress={(d: DateData) => setSelected(d.dateString)}
              theme={calendarTheme}
              style={styles.calendar}
            />
          }
          renderItem={({ item }) => (
            <DiaryCard
              entry={item}
              onPress={() => router.push(`/entry/${item.id}`)}
            />
          )}
          ItemSeparatorComponent={() => (
            <View style={{ height: Spacing.two }} />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            loading ? (
              <ActivityIndicator color={colors.accent} style={styles.center} />
            ) : (
              <ThemedText themeColor="textSecondary" style={styles.center}>
                You are not very expressive, are you? Tap the + button below to
                add your first entry.
              </ThemedText>
            )
          }
        />
      </SafeAreaView>

      <Pressable
        onPress={() => router.push("/entry/new")}
        style={({ pressed }) => [
          styles.add,
          { backgroundColor: colors.accent },
          pressed && { opacity: 0.85 },
        ]}
      >
        <SymbolView
          name={{
            ios: "plus.rectangle.on.rectangle",
            android: "note_stack_add",
          }}
          tintColor={colors.background}
          size={24}
        />
      </Pressable>
    </View>
  );
}

const calendarTheme = {
  calendarBackground: colors.backgroundLight,
  monthTextColor: colors.text,
  dayTextColor: colors.text,
  todayTextColor: colors.accent,
  selectedDayTextColor: colors.background,
  selectedDayBackgroundColor: colors.accent,
  arrowColor: colors.accent,
  textDisabledColor: colors.backgroundDark,
  textSectionTitleColor: colors.textSecondary,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: {
    flex: 1,
    padding: Spacing.three,
  },
  calendar: {
    borderRadius: BorderRadius.medium,
    overflow: "hidden",
  },
  list: {
    gap: Spacing.two,
    paddingTop: Spacing.three,
  },
  center: {
    marginTop: Spacing.six,
    textAlign: "center",
  },
  add: {
    position: "absolute",
    right: Spacing.four,
    bottom: Spacing.four,
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
});
