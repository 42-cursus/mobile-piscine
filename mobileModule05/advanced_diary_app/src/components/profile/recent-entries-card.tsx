import { View } from "react-native";
import { router } from "expo-router";

import { DiaryCard } from "@/components/diary-card";
import { Card } from "@/components/profile/card";
import { Spacing } from "@/constants/theme";
import type { DiaryEntry } from "@/lib/diary";
import { ThemedText } from "../themed-text";

export function RecentEntriesCard({ entries }: { entries: DiaryEntry[] }) {
  return (
    <Card title="Recent entries">
      {entries.length === 0 ? (
        <ThemedText type="small" themeColor="textSecondary">
          No entries yet
        </ThemedText>
      ) : (
        <View style={{ gap: Spacing.two }}>
          {entries.map((e) => (
            <DiaryCard
              key={e.id}
              entry={e}
              onPress={() => router.push(`/entry/${e.id}`)}
            />
          ))}
        </View>
      )}
    </Card>
  );
}
