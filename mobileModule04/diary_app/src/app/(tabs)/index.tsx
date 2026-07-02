import { useCallback, useState } from "react";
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

import { ThemedText } from "@/components/themed-text";
import { DiaryCard } from "@/components/diary-card";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { listEntries, type DiaryEntry } from "@/lib/diary";

export default function DiaryScreen() {
  const [entries, setEntries] = useState<DiaryEntry[] | null>(null);
  const [refreshing, setRefreshing] = useState(false);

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

  const loading = entries == null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <FlatList
          data={entries ?? []}
          keyExtractor={(e) => e.id}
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
              <ThemedText themeColor="textSecondary" style={[styles.center]}>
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: {
    flex: 1,
    padding: Spacing.three,
  },
  list: {
    gap: Spacing.two,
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
