import { View } from "react-native";
import { router } from "expo-router";

import { DiaryCard } from "@/components/diary-card";
import { Card } from "@/components/profile/card";
import { Spacing } from "@/constants/theme";
import type { DiaryEntry } from "@/lib/diary";

export function RecentEntriesCard({ entries }: { entries: DiaryEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <Card title="Recent entries">
      <View style={{ gap: Spacing.two }}>
        {entries.map((e) => (
          <DiaryCard
            key={e.id}
            entry={e}
            onPress={() => router.push(`/entry/${e.id}`)}
          />
        ))}
      </View>
    </Card>
  );
}