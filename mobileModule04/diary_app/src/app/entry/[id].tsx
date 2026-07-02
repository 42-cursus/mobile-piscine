import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";

import { Button } from "@/components/button";
import { ThemedText } from "@/components/themed-text";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import {
  deleteEntry,
  formatEntryDate,
  getEntry,
  type DiaryEntry,
} from "@/lib/diary";

export default function EntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [entry, setEntry] = useState<DiaryEntry | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      setEntry(await getEntry(id));
    } catch {
      setEntry(null);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function onDelete() {
    Alert.alert("Delete entry?", "This cannot be undone.", [
      { text: "Cancel" },
      { text: "Delete", style: "destructive", onPress: confirmDelete },
    ]);
  }

  async function confirmDelete() {
    setBusy(true);
    try {
      await deleteEntry(id);
      router.back();
    } catch (e: any) {
      Alert.alert("Could not delete", e?.message ?? "Unknown error");
    } finally {
      setBusy(false);
    }
  }

  if (!entry) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ThemedText themeColor="textSecondary">Loading…</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.body}>
          <View style={styles.row}>
            <ThemedText type="small" themeColor="textSecondary">
              {formatEntryDate(entry.entry_date)}
            </ThemedText>
            <View style={[styles.pill, { backgroundColor: colors.accent }]}>
              <ThemedText type="smallBold" style={{ color: colors.background }}>
                {entry.feeling}
              </ThemedText>
            </View>
          </View>
          <ThemedText type="subtitle" style={styles.title}>
            {entry.title}
          </ThemedText>
          <ThemedText style={styles.content}>{entry.content}</ThemedText>
        </ScrollView>
        <View style={styles.footer}>
          <Button
            label="Delete entry"
            symbol={{ android: "delete" }}
            onPress={onDelete}
            busy={busy}
            palette={{
              bg: colors.backgroundLight,
              fg: colors.accent,
              border: colors.backgroundDark,
            }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  body: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pill: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
  },
  title: {
    marginTop: Spacing.one,
  },
  content: {
    lineHeight: 24,
    fontSize: 16,
    fontWeight: 500,
    marginTop: Spacing.one,
  },
  footer: {
    padding: Spacing.three,
  },
});
