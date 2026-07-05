import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";

import { Button } from "@/components/button";
import { DiaryCard } from "@/components/diary-card";
import { FeelingBar } from "@/components/feeling-bar";
import { ThemedText } from "@/components/themed-text";
import { BorderRadius, FontSizes, Spacing, colors } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import {
  computeStats,
  formatEntryDate,
  listEntries,
  type DiaryEntry,
  type DiaryStats,
} from "@/lib/diary";

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const avatar = session?.user?.user_metadata?.avatar_url as string | undefined;
  const name = (session?.user?.user_metadata?.full_name ?? "User") as string;
  const email = (session?.user?.email ?? "") as string;

  const [stats, setStats] = useState<DiaryStats | null>(null);
  const [recent, setRecent] = useState<DiaryEntry[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        try {
          const entries = await listEntries();
          if (!active) return;
          setStats(computeStats(entries));
          setRecent(entries.slice(0, 2));
        } catch {
          if (active) {
            setStats(null);
            setRecent([]);
          }
        }
      })();
      return () => {
        active = false;
      };
    }, []),
  );

  const loading = stats == null;
  const hasWinner =
    stats != null &&
    stats.total > 0 &&
    (stats.feelings[1]
      ? stats.feelings[0].count > stats.feelings[1].count
      : true);

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.identity}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatar} />
          ) : null}
          <ThemedText type="subtitle" style={styles.name}>
            {name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {email}
          </ThemedText>
        </View>

        {loading ? (
          <ActivityIndicator color={colors.accent} style={styles.loader} />
        ) : (
          <View style={{ gap: Spacing.three }}>
            <View style={styles.statRow}>
              <Stat label="Total entries" value={String(stats!.total)} />
              <Stat label="This month" value={String(stats!.thisMonth)} />
              <Stat
                label="Last logged"
                value={
                  stats!.lastEntryDate
                    ? formatEntryDate(stats!.lastEntryDate)
                    : "—"
                }
              />
            </View>

            <View style={styles.card}>
              <ThemedText type="smallBold" style={styles.cardTitle}>
                Feelings
              </ThemedText>
              <View style={{ gap: Spacing.one }}>
                {stats!.feelings.map((f, i) => (
                  <FeelingBar
                    key={f.key}
                    stat={f}
                    highlight={i === 0 && hasWinner}
                  />
                ))}
              </View>
            </View>

            {recent.length > 0 ? (
              <View style={styles.card}>
                <ThemedText type="smallBold" style={styles.cardTitle}>
                  Recent entries
                </ThemedText>
                <View style={{ gap: Spacing.two }}>
                  {recent.map((e) => (
                    <DiaryCard
                      key={e.id}
                      entry={e}
                      onPress={() => router.push(`/entry/${e.id}`)}
                    />
                  ))}
                </View>
              </View>
            ) : null}
          </View>
        )}

        <Button
          label="Sign out"
          symbol={{ android: "logout" }}
          onPress={signOut}
          style={styles.signOut}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <ThemedText
        type="small"
        themeColor="textSecondary"
        style={styles.statLabel}
      >
        {label}
      </ThemedText>
      <ThemedText type="smallBold" style={styles.statValue}>
        {value}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    gap: Spacing.four,
  },
  identity: {
    alignItems: "center",
    gap: Spacing.two,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.full,
  },
  name: {
    fontSize: 24,
    marginTop: Spacing.two,
  },
  loader: {
    paddingVertical: Spacing.six,
  },
  statRow: {
    flexDirection: "row",
    gap: Spacing.two,
  },
  stat: {
    flex: 1,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    alignSelf: "center",
  },
  statValue: {
    fontSize: FontSizes.medium,
    alignSelf: "center",
    marginTop: Spacing.half,
  },
  card: {
    backgroundColor: colors.backgroundLight,
    borderColor: colors.backgroundDark,
    borderWidth: 1,
    borderRadius: BorderRadius.medium,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  cardTitle: {
    fontSize: 14,
  },
  signOut: {
    marginTop: Spacing.two,
  },
});
