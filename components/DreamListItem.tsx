import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { DreamTypeBadge } from "@/components/DreamTypeBadge";
import { useTheme } from "@/hooks/useTheme";
import { getDreamTypeAccentColor } from "@/lib/dreamType";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

interface DreamListItemProps {
  dream: Dream;
  index?: number;
}

export function DreamListItem({ dream, index }: DreamListItemProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );
  const previewTags = dream.tags.slice(0, 3);
  const accentColor = getDreamTypeAccentColor(dream.type, colors);

  return (
    <Link href={`/dream/${dream.slug}`} asChild>
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`${dream.title} ${dream.type} 해몽 보기`}
      >
        <View style={[styles.accent, { backgroundColor: accentColor }]} />

        <View style={styles.body}>
          <View style={styles.topRow}>
            <View style={styles.titleWrap}>
              {index !== undefined && (
                <Text style={styles.index}>{index + 1}</Text>
              )}
              <Text style={styles.title} numberOfLines={1}>
                {dream.title}
              </Text>
            </View>
            <DreamTypeBadge type={dream.type} />
          </View>

          <Text style={styles.summary} numberOfLines={2}>
            {dream.summary}
          </Text>

          {previewTags.length > 0 && (
            <View style={styles.tagRow}>
              {previewTags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <Text style={styles.chevron} accessibilityElementsHidden>
          ›
        </Text>
      </Pressable>
    </Link>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number; lg: number },
  spacing: { xs: number; sm: number; md: number }
) {
  return StyleSheet.create({
    row: {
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
    },
    pressed: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    accent: {
      alignSelf: "stretch",
      width: 4,
    },
    body: {
      flex: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    topRow: {
      alignItems: "flex-start",
      flexDirection: "row",
      gap: spacing.sm,
      justifyContent: "space-between",
      marginBottom: spacing.xs,
    },
    titleWrap: {
      alignItems: "center",
      flex: 1,
      flexDirection: "row",
      gap: spacing.xs,
    },
    index: {
      color: colors.textTertiary,
      fontSize: 13,
      fontWeight: "700",
      minWidth: 18,
    },
    title: {
      color: colors.text,
      flex: 1,
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: -0.3,
    },
    summary: {
      color: colors.textSecondary,
      fontSize: 13,
      lineHeight: 20,
      marginBottom: spacing.sm,
    },
    tagRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6,
    },
    tag: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
    },
    tagText: {
      color: colors.textTertiary,
      fontSize: 11,
      fontWeight: "600",
    },
    chevron: {
      color: colors.textTertiary,
      fontSize: 24,
      fontWeight: "300",
      marginLeft: spacing.xs,
    },
  });
}
