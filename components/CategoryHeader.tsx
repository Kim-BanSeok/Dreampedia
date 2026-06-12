import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { getCategoryMeta } from "@/constants/categoryMeta";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { Dream, DreamType } from "@/types/dream";

interface CategoryHeaderProps {
  categoryName: string;
  label: string;
  dreams: Dream[];
}

function countByType(dreams: Dream[], type: DreamType) {
  return dreams.filter((d) => d.type === type).length;
}

export function CategoryHeader({ categoryName, label, dreams }: CategoryHeaderProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );
  const meta = getCategoryMeta(categoryName);
  const good = countByType(dreams, "길몽");
  const bad = countByType(dreams, "흉몽");
  const neutral = countByType(dreams, "보통");

  return (
    <View style={styles.wrap}>
      <View style={styles.hero}>
        <Text style={styles.icon}>{meta?.icon ?? "📖"}</Text>
        <Text style={styles.title}>{label}</Text>
        <Text style={styles.description}>
          {meta?.description ?? "이 카테고리의 꿈해몽을 모아봤어요"}
        </Text>
        <Text style={styles.count}>총 {dreams.length}개의 꿈해몽</Text>
      </View>

      {dreams.length > 0 && (
        <View style={styles.statsRow}>
          <View style={[styles.statChip, styles.statGood]}>
            <Text style={[styles.statLabel, styles.statLabelGood]}>길몽</Text>
            <Text style={[styles.statValue, styles.statValueGood]}>{good}</Text>
          </View>
          <View style={[styles.statChip, styles.statBad]}>
            <Text style={[styles.statLabel, styles.statLabelBad]}>흉몽</Text>
            <Text style={[styles.statValue, styles.statValueBad]}>{bad}</Text>
          </View>
          <View style={[styles.statChip, styles.statNeutral]}>
            <Text style={[styles.statLabel, styles.statLabelNeutral]}>보통</Text>
            <Text style={[styles.statValue, styles.statValueNeutral]}>{neutral}</Text>
          </View>
        </View>
      )}

      {dreams.length > 0 && (
        <Text style={styles.listHint}>탭하면 자세한 해몽을 볼 수 있어요</Text>
      )}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number; lg: number },
  spacing: { xs: number; sm: number; md: number; lg: number }
) {
  return StyleSheet.create({
    wrap: {
      marginBottom: spacing.md,
    },
    hero: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      marginBottom: spacing.md,
      padding: spacing.lg,
    },
    icon: {
      fontSize: 36,
      marginBottom: spacing.sm,
    },
    title: {
      color: colors.text,
      fontSize: 26,
      fontWeight: "800",
      letterSpacing: -0.6,
      marginBottom: spacing.xs,
    },
    description: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.md,
    },
    count: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "700",
    },
    statsRow: {
      flexDirection: "row",
      gap: spacing.sm,
      marginBottom: spacing.sm,
    },
    statChip: {
      alignItems: "center",
      borderRadius: borderRadius.md,
      flex: 1,
      paddingVertical: spacing.sm + 2,
    },
    statGood: {
      backgroundColor: colors.goodBg,
    },
    statBad: {
      backgroundColor: colors.badBg,
    },
    statNeutral: {
      backgroundColor: colors.neutralBg,
    },
    statLabel: {
      fontSize: 11,
      fontWeight: "600",
      marginBottom: 2,
    },
    statLabelGood: { color: colors.good },
    statLabelBad: { color: colors.bad },
    statLabelNeutral: { color: colors.neutral },
    statValue: {
      fontSize: 18,
      fontWeight: "800",
    },
    statValueGood: { color: colors.good },
    statValueBad: { color: colors.bad },
    statValueNeutral: { color: colors.neutral },
    listHint: {
      color: colors.textTertiary,
      fontSize: 12,
      fontWeight: "500",
      marginBottom: spacing.xs,
    },
  });
}
