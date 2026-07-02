import { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Button } from "@/components/button";
import { TextField } from "@/components/text-field";
import { FeelingPicker, type FeelingKey } from "@/components/feeling-scale";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/AuthContext";
import { BorderRadius, Spacing, colors } from "@/constants/theme";
import { createEntry, formatEntryDate, todayISO } from "@/lib/diary";

export default function NewEntryScreen() {
  const { session } = useAuth();
  const date = todayISO();

  const [title, setTitle] = useState("");
  const [feeling, setFeeling] = useState<FeelingKey>("neutral");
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
        feeling,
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
    <SafeAreaView edges={["bottom"]} style={[styles.container]}>
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText
          type="small"
          themeColor="textSecondary"
          style={[
            styles.chip,
            {
              backgroundColor: colors.backgroundLight,
              borderColor: colors.backgroundDark,
            },
          ]}
        >
          {formatEntryDate(date)}
        </ThemedText>

        <TextField placeholder="Title" value={title} onChangeText={setTitle} />

        <View style={{ gap: Spacing.one }}>
          <ThemedText style={{ paddingLeft: Spacing.two }}>
            How are you feeling today ?
          </ThemedText>
          <FeelingPicker value={feeling} onChange={setFeeling} />
        </View>

        <View style={{ gap: Spacing.one }}>
          <ThemedText style={{ paddingLeft: Spacing.two }}>
            Write a few words about your day
          </ThemedText>
          <TextField
            placeholder="What happened today ?"
            value={content}
            onChangeText={setContent}
            multiline
            style={[styles.input, styles.content]}
          />
        </View>
      </ScrollView>

      <Button label="Save entry" onPress={onSave} busy={busy} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.three,
  },
  form: {
    gap: Spacing.four,
  },
  chip: {
    alignSelf: "flex-start",
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  content: {
    minHeight: 160,
    textAlignVertical: "top",
  },
});
