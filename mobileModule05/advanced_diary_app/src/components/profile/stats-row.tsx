import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { FontSizes, Spacing } from "@/constants/theme";
import { formatEntryDate, type DiaryStats } from "@/lib/diary";

export function StatsRow({ stats }: { stats: DiaryStats }) {
  return (
    <View style={styles.row}>
      <Stat label="Total entries" value={String(stats.total)} />
      <Stat label="This month" value={String(stats.thisMonth)} />
      <Stat
        label="Last logged"
        value={
          stats.lastEntryDate ? formatEntryDate(stats.lastEntryDate) : "—"
        }
      />
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <ThemedText
        type="small"
        themeColor="textSecondary"
        style={styles.label}
      >
        {label}
      </ThemedText>
      <ThemedText type="smallBold" style={styles.value}>
        {value}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: Spacing.two,
  },
  stat: {
    flex: 1,
  },
  label: {
    fontSize: FontSizes.xs,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    alignSelf: "center",
  },
  value: {
    fontSize: FontSizes.medium,
    alignSelf: "center",
    marginTop: Spacing.half,
  },
});