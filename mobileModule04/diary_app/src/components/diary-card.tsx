import { Pressable, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { formatEntryDate, type DiaryEntry } from "@/lib/diary";

type Props = {
  entry: DiaryEntry;
  onPress: () => void;
};

export function DiaryCard({ entry, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      <View
        style={[styles.card, { backgroundColor: colors.backgroundLight, borderColor: colors.backgroundDark }]}
      >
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
        <ThemedText type="smallBold" style={styles.title}>
          {entry.title}
        </ThemedText>
        <ThemedText
          type="small"
          themeColor="textSecondary"
          numberOfLines={2}
          style={styles.preview}
        >
          {entry.content}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  card: {
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.one,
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
    fontSize: 16,
    fontWeight: 700,
  },
  preview: {
    lineHeight: 20,
  },
});
