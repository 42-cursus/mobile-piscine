import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";

import { Button } from "@/components/button";
import { FeelingDot } from "@/components/feeling-scale";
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
    <SafeAreaView edges={["bottom"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.row}>
          <ThemedText
            type="small"
            themeColor="textSecondary"
            style={styles.pill}
          >
            {formatEntryDate(entry.entry_date)}
          </ThemedText>
          <FeelingDot level={entry.feeling} size={40} />
        </View>

        <ThemedText type="subtitle">{entry.title}</ThemedText>

        <ThemedText>{entry.content}</ThemedText>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Delete entry"
          symbol={{ android: "delete" }}
          onPress={onDelete}
          busy={busy}
          palette={{
            fg: colors.accent,
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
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
    alignSelf: "flex-start",
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    backgroundColor: colors.backgroundLight,
    borderColor: colors.backgroundDark,
  },
  footer: {
    padding: Spacing.three,
  },
});
