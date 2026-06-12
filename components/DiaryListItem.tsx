import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { formatDiaryDate } from "@/lib/dreamDiary";
import { getDreamBySlug } from "@/lib/getDreamBySlug";
import { ThemeColors } from "@/constants/theme";
import { DreamDiaryEntry } from "@/types/diary";

interface DiaryListItemProps {
  entry: DreamDiaryEntry;
}

export function DiaryListItem({ entry }: DiaryListItemProps) {
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow),
    [colors, borderRadius, spacing, shadow]
  );

  const linkedDream = entry.linkedDreamSlug
    ? getDreamBySlug(entry.linkedDreamSlug)
    : undefined;
  const previewTitle = entry.title.trim() || entry.content.trim().split("\n")[0] || "제목 없음";
  const previewBody =
    entry.title.trim() && entry.content.trim()
      ? entry.content.trim()
      : entry.content.trim().split("\n").slice(1).join("\n").trim() || entry.content.trim();

  return (
    <Link href={`/diary/${entry.id}`} asChild>
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`${formatDiaryDate(entry.dreamDate)} 꿈 일기`}
      >
        <View style={styles.accent} />
        <View style={styles.body}>
          <Text style={styles.date}>{formatDiaryDate(entry.dreamDate)}</Text>
          <Text style={styles.title} numberOfLines={1}>
            {previewTitle}
          </Text>
          {previewBody ? (
            <Text style={styles.preview} numberOfLines={2}>
              {previewBody}
            </Text>
          ) : null}
          {linkedDream ? (
            <View style={styles.linkBadge}>
              <Text style={styles.linkBadgeText}>📖 {linkedDream.title}</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    </Link>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number; full: number },
  spacing: { md: number; sm: number; xs: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    card: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      flexDirection: "row",
      marginBottom: spacing.sm,
      minHeight: 88,
      overflow: "hidden",
      paddingRight: spacing.md,
      ...shadow.card,
    },
    pressed: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    accent: {
      alignSelf: "stretch",
      backgroundColor: colors.primary,
      opacity: 0.85,
      width: 4,
    },
    body: {
      flex: 1,
      minWidth: 0,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    date: {
      color: colors.primary,
      fontSize: 12,
      fontWeight: "700",
      marginBottom: spacing.xs,
    },
    title: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: -0.3,
      marginBottom: spacing.xs,
    },
    preview: {
      color: colors.textSecondary,
      fontSize: 13,
      lineHeight: 20,
    },
    linkBadge: {
      alignSelf: "flex-start",
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.full,
      marginTop: spacing.sm,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 4,
    },
    linkBadgeText: {
      color: colors.primaryDark,
      fontSize: 11,
      fontWeight: "600",
    },
    chevron: {
      color: colors.textTertiary,
      flexShrink: 0,
      fontSize: 24,
      fontWeight: "300",
    },
  });
}
