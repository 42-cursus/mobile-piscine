import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { FeelingDot } from "@/components/feeling-scale";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import type { FeelingStat } from "@/lib/diary";

export function FeelingBar({
  stat,
  highlight,
}: {
  stat: FeelingStat;
  highlight?: boolean;
}) {
  return (
    <View style={[styles.row, highlight && styles.highlight]}>
      <View style={styles.header}>
        <View style={styles.id}>
          <FeelingDot level={stat.key} size={18} />
          <ThemedText
            type="smallBold"
            style={{ color: highlight ? colors.accent : colors.text }}
          >
            {stat.label}
          </ThemedText>
          {highlight ? (
            <ThemedText style={styles.chip}>Most used</ThemedText>
          ) : null}
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {stat.count} · {stat.pct}%
        </ThemedText>
      </View>
      <View style={styles.track}>
        <View
          style={{
            width: `${stat.pct}%`,
            height: "100%",
            backgroundColor: stat.color,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: BorderRadius.small,
    borderLeftWidth: 0,
    paddingVertical: Spacing.two,
    paddingLeft: Spacing.two,
    gap: Spacing.one,
  },
  highlight: {
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  id: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  chip: {
    fontSize: 10,
    color: colors.accent,
    fontWeight: "600",
  },
  track: {
    height: 5,
    borderRadius: BorderRadius.full,
    backgroundColor: colors.backgroundDark,
    overflow: "hidden",
  },
});