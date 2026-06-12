import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { categories } from "@/data/categories";
import { categoryMeta } from "@/constants/categoryMeta";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface CategoryListProps {
  limit?: number;
}

export function CategoryList({ limit }: CategoryListProps) {
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow),
    [colors, borderRadius, spacing, shadow]
  );
  const visibleCategories = limit ? categories.slice(0, limit) : categories;

  return (
    <View style={styles.grid}>
      {visibleCategories.map((category) => {
        const meta = categoryMeta[category.name];
        return (
          <View key={category.name} style={styles.cell}>
            <Link href={`/category/${category.name}`} asChild>
              <Pressable
                style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                accessibilityRole="button"
                accessibilityLabel={`${category.label} 카테고리`}
              >
                <View style={styles.iconWrap}>
                  <Text style={styles.icon}>{meta?.icon ?? "📖"}</Text>
                </View>
                <View style={styles.textWrap}>
                  <Text style={styles.label}>{category.label}</Text>
                  <Text style={styles.shortDesc} numberOfLines={1}>
                    {meta?.shortDescription ?? meta?.description}
                  </Text>
                </View>
              </Pressable>
            </Link>
          </View>
        );
      })}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number; lg: number },
  spacing: { sm: number; md: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    cell: {
      width: "48%",
    },
    card: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: borderRadius.lg,
      flexDirection: "row",
      minHeight: 76,
      padding: spacing.sm + 4,
      ...shadow.card,
    },
    pressed: {
      backgroundColor: colors.primaryMuted,
    },
    iconWrap: {
      alignItems: "center",
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.md,
      height: 44,
      justifyContent: "center",
      marginRight: spacing.sm,
      width: 44,
    },
    icon: {
      fontSize: 22,
    },
    textWrap: {
      flex: 1,
    },
    label: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
      letterSpacing: -0.2,
      marginBottom: 2,
    },
    shortDesc: {
      color: colors.textTertiary,
      fontSize: 11,
      lineHeight: 15,
    },
  });
}
