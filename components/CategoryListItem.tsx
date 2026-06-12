import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { categoryMeta } from "@/constants/categoryMeta";
import { Category } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface CategoryListItemProps {
  category: Category;
  dreamCount: number;
}

export function CategoryListItem({ category, dreamCount }: CategoryListItemProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );
  const meta = categoryMeta[category.name];

  return (
    <Link href={`/category/${category.name}`} asChild>
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`${category.label} 카테고리, ${dreamCount}개`}
      >
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{meta?.icon ?? "📖"}</Text>
        </View>
        <View style={styles.body}>
          <View style={styles.topRow}>
            <Text style={styles.label}>{category.label}</Text>
            <Text style={styles.count}>{dreamCount}개</Text>
          </View>
          <Text style={styles.description} numberOfLines={2}>
            {meta?.description ?? "이 카테고리의 꿈해몽을 모아봤어요"}
          </Text>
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
  borderRadius: { lg: number; md: number },
  spacing: { md: number; sm: number; xs: number }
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
      padding: spacing.md,
    },
    pressed: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    iconWrap: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      height: 48,
      justifyContent: "center",
      marginRight: spacing.md,
      width: 48,
    },
    icon: {
      fontSize: 24,
    },
    body: {
      flex: 1,
    },
    topRow: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: spacing.xs,
    },
    label: {
      color: colors.text,
      flex: 1,
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: -0.3,
    },
    count: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "700",
      marginLeft: spacing.sm,
    },
    description: {
      color: colors.textSecondary,
      fontSize: 13,
      lineHeight: 20,
    },
    chevron: {
      color: colors.textTertiary,
      fontSize: 24,
      fontWeight: "300",
      marginLeft: spacing.sm,
    },
  });
}
