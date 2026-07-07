import { View } from "react-native";

import { FeelingBar } from "@/components/feeling-bar";
import { Card } from "@/components/profile/card";
import { Spacing } from "@/constants/theme";
import type { DiaryStats } from "@/lib/diary";

export function FeelingsCard({
  stats,
  hasMostUsed,
}: {
  stats: DiaryStats;
  hasMostUsed: boolean;
}) {
  return (
    <Card title="Feelings">
      <View style={{ gap: Spacing.one }}>
        {stats.feelings.map((f, i) => (
          <FeelingBar key={f.key} stat={f} highlight={i === 0 && hasMostUsed} />
        ))}
      </View>
    </Card>
  );
}
