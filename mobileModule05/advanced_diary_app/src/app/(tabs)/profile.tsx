import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";

import { Button } from "@/components/button";
import { FeelingsCard } from "@/components/profile/feelings-card";
import { RecentEntriesCard } from "@/components/profile/recent-entries-card";
import { StatsRow } from "@/components/profile/stats-row";
import { ThemedText } from "@/components/themed-text";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import {
  computeStats,
  listEntries,
  type DiaryEntry,
  type DiaryStats,
} from "@/lib/diary";

function useDiaryData() {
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

  const hasMostUsed =
    stats != null &&
    stats.total > 0 &&
    (stats.feelings[1]
      ? stats.feelings[0].count > stats.feelings[1].count
      : true);

  return { stats, recent, hasMostUsed };
}

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const avatar = session?.user?.user_metadata?.avatar_url as string | undefined;
  const name = (session?.user?.user_metadata?.full_name ?? "User") as string;
  const email = (session?.user?.email ?? "") as string;

  const { stats, recent, hasMostUsed } = useDiaryData();

  if (stats == null) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ActivityIndicator color={colors.accent} style={styles.loader} />
      </SafeAreaView>
    );
  }

  return (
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

      <StatsRow stats={stats} />
      <FeelingsCard stats={stats} hasMostUsed={hasMostUsed} />
      <RecentEntriesCard entries={recent} />

      <Button
        label="Sign out"
        symbol={{ android: "logout" }}
        onPress={signOut}
        style={styles.signOut}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    backgroundColor: colors.background,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    gap: Spacing.four,
    minHeight: "100%",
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
    flex: 1,
    justifyContent: "center",
  },
  signOut: {
    marginTop: "auto",
  },
});
