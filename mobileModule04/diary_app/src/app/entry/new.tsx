import { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { TextField } from "@/components/text-field";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/AuthContext";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { createEntry, formatEntryDate, todayISO } from "@/lib/diary";

export default function NewEntryScreen() {
  const { session } = useAuth();
  const date = todayISO();

  const [title, setTitle] = useState("");
  const [feeling, setFeeling] = useState("");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSave() {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Missing fields", "Title and content are required.");
      return;
    }
    setBusy(true);
    try {
      await createEntry({
        entry_date: date,
        title: title.trim(),
        feeling: feeling.trim() || "—",
        content: content.trim(),
        user_id: session!.user.id,
        email: session!.user.email ?? "",
      });
      router.back();
    } catch (e: any) {
      Alert.alert("Could not save", e?.message ?? "Unknown error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.chip,
              {
                backgroundColor: colors.backgroundLight,
                borderColor: colors.backgroundDark,
              },
            ]}
          >
            <ThemedText type="small" themeColor="textSecondary">
              {formatEntryDate(date)}
            </ThemedText>
          </View>
          <TextField
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
          <TextField
            placeholder="Feeling (e.g. calm, happy, tired)"
            value={feeling}
            onChangeText={setFeeling}
            style={styles.input}
          />
          <TextField
            placeholder="Write about your day..."
            value={content}
            onChangeText={setContent}
            multiline
            style={[styles.input, styles.content]}
          />
        </ScrollView>
        <View style={styles.footer}>
          <Button
            label="Save entry"
            onPress={onSave}
            busy={busy}
            palette={{ bg: colors.accent, fg: colors.background, border: colors.accent }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  form: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  chip: {
    alignSelf: "flex-start",
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  input: {},
  content: {
    minHeight: 160,
    textAlignVertical: "top",
  },
  footer: {
    padding: Spacing.three,
  },
});
