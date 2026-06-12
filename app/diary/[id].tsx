import { Link, useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { DiaryForm } from "@/components/DiaryForm";
import { DreamTypeBadge } from "@/components/DreamTypeBadge";
import { useTheme } from "@/hooks/useTheme";
import {
  deleteDiaryEntry,
  formatDiaryDate,
  getDiaryEntry,
  updateDiaryEntry,
} from "@/lib/dreamDiary";
import { getDreamBySlug } from "@/lib/getDreamBySlug";
import { ThemeColors } from "@/constants/theme";
import { DreamDiaryEntry } from "@/types/diary";

export default function DiaryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, borderRadius, layout, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing, shadow),
    [colors, borderRadius, layout, spacing, shadow]
  );
  const [entry, setEntry] = useState<DreamDiaryEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const load = useCallback(async () => {
    if (!id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setEntry(await getDiaryEntry(id));
    setLoading(false);
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>일기를 찾을 수 없어요</Text>
      </View>
    );
  }

  if (!entry) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {loading ? "불러오는 중…" : "일기를 찾을 수 없어요"}
        </Text>
      </View>
    );
  }

  const linkedDream = entry.linkedDreamSlug
    ? getDreamBySlug(entry.linkedDreamSlug)
    : undefined;

  if (editing) {
    return (
      <DiaryForm
        initial={entry}
        closeOnSave={false}
        onSave={async (input) => {
          const updated = await updateDiaryEntry(id, input);
          if (updated) setEntry(updated);
          setEditing(false);
        }}
        onDelete={async () => {
          await deleteDiaryEntry(id);
        }}
      />
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Text style={styles.date}>{formatDiaryDate(entry.dreamDate)}</Text>
          <Pressable
            onPress={() => setEditing(true)}
            accessibilityRole="button"
            accessibilityLabel="수정"
          >
            <Text style={styles.editLink}>수정</Text>
          </Pressable>
        </View>

        {entry.title.trim() ? (
          <Text style={styles.title}>{entry.title.trim()}</Text>
        ) : null}

        <Text style={styles.body}>{entry.content}</Text>

        {linkedDream ? (
          <View style={styles.linkSection}>
            <Text style={styles.linkLabel}>연결된 해몽</Text>
            <Link href={`/dream/${linkedDream.slug}`} asChild>
              <Pressable
                style={({ pressed }) => [styles.linkCard, pressed && styles.linkCardPressed]}
                accessibilityRole="button"
                accessibilityLabel={`${linkedDream.title} 해몽 보기`}
              >
                <View style={styles.linkCardTop}>
                  <Text style={styles.linkTitle} numberOfLines={1}>
                    {linkedDream.title}
                  </Text>
                  <DreamTypeBadge type={linkedDream.type} size="sm" />
                </View>
                <Text style={styles.linkSummary} numberOfLines={2}>
                  {linkedDream.summary}
                </Text>
                <Text style={styles.linkCta}>해몽 보기 →</Text>
              </Pressable>
            </Link>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number; md: number },
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; sm: number; xs: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.background,
      flex: 1,
    },
    content: {
      paddingBottom: spacing.lg * 2,
    },
    container: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      padding: spacing.lg,
      width: "100%",
    },
    center: {
      alignItems: "center",
      backgroundColor: colors.background,
      flex: 1,
      justifyContent: "center",
      padding: spacing.lg,
    },
    errorText: {
      color: colors.textSecondary,
      fontSize: 15,
    },
    topRow: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: spacing.sm,
    },
    date: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "700",
    },
    editLink: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "600",
    },
    title: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
      letterSpacing: -0.4,
      marginBottom: spacing.md,
    },
    body: {
      color: colors.text,
      fontSize: 16,
      lineHeight: 26,
    },
    linkSection: {
      borderTopColor: colors.borderLight,
      borderTopWidth: 1,
      marginTop: spacing.lg,
      paddingTop: spacing.lg,
    },
    linkLabel: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: spacing.sm,
    },
    linkCard: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      padding: spacing.md,
      ...shadow.card,
    },
    linkCardPressed: {
      backgroundColor: colors.primaryMuted,
    },
    linkCardTop: {
      alignItems: "center",
      flexDirection: "row",
      gap: spacing.sm,
      justifyContent: "space-between",
      marginBottom: spacing.xs,
    },
    linkTitle: {
      color: colors.text,
      flex: 1,
      fontSize: 16,
      fontWeight: "700",
    },
    linkSummary: {
      color: colors.textSecondary,
      fontSize: 13,
      lineHeight: 20,
      marginBottom: spacing.sm,
    },
    linkCta: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "700",
    },
  });
}
