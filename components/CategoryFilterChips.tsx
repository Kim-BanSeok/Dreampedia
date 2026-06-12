import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { categoryMeta } from "@/constants/categoryMeta";
import { categories } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { DreamType } from "@/types/dream";

interface CategoryFilterChipsProps {
  selectedCategory?: string;
  selectedType?: DreamType;
  query?: string;
}

export function CategoryFilterChips({
  selectedCategory,
  selectedType,
  query = "",
}: CategoryFilterChipsProps) {
  const router = useRouter();
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  const navigate = (category?: string) => {
    const params: Record<string, string> = {};
    const trimmed = query.trim();
    if (trimmed) params.q = trimmed;
    if (category) params.category = category;
    if (selectedType) params.type = selectedType;

    router.replace({
      pathname: "/search",
      params,
    });
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>카테고리</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          style={({ pressed }) => [
            styles.chip,
            !selectedCategory && styles.chipSelected,
            pressed && styles.chipPressed,
          ]}
          onPress={() => navigate(undefined)}
          accessibilityRole="button"
          accessibilityState={{ selected: !selectedCategory }}
          accessibilityLabel="전체 카테고리"
        >
          <Text style={[styles.chipText, !selectedCategory && styles.chipTextSelected]}>
            전체
          </Text>
        </Pressable>

        {categories.map((category) => {
          const selected = selectedCategory === category.name;
          const icon = categoryMeta[category.name]?.icon ?? "📖";
          return (
            <Pressable
              key={category.name}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && styles.chipPressed,
              ]}
              onPress={() => navigate(category.name)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${category.label} 카테고리`}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {icon} {category.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number },
  spacing: { sm: number; xs: number; md: number }
) {
  return StyleSheet.create({
    wrap: {
      marginTop: spacing.md,
    },
    label: {
      color: colors.textTertiary,
      fontSize: 12,
      fontWeight: "600",
      marginBottom: spacing.sm,
    },
    scrollContent: {
      gap: spacing.sm,
      paddingRight: spacing.sm,
    },
    chip: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: borderRadius.full,
      borderWidth: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    chipSelected: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primary,
    },
    chipPressed: {
      opacity: 0.9,
    },
    chipText: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: "600",
    },
    chipTextSelected: {
      color: colors.primary,
      fontWeight: "700",
    },
  });
}
