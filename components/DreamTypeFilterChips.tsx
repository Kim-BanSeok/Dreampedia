import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { DreamType } from "@/types/dream";

const DREAM_TYPES: { type: DreamType; icon: string }[] = [
  { type: "길몽", icon: "🍀" },
  { type: "흉몽", icon: "⚡" },
  { type: "보통", icon: "◯" },
];

interface DreamTypeFilterChipsProps {
  selectedType?: DreamType;
  selectedCategory?: string;
  query?: string;
}

export function DreamTypeFilterChips({
  selectedType,
  selectedCategory,
  query = "",
}: DreamTypeFilterChipsProps) {
  const router = useRouter();
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  const navigate = (type?: DreamType) => {
    const params: Record<string, string> = {};
    const trimmed = query.trim();
    if (trimmed) params.q = trimmed;
    if (selectedCategory) params.category = selectedCategory;
    if (type) params.type = type;

    router.replace({
      pathname: "/search",
      params,
    });
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>길흉 구분</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          style={({ pressed }) => [
            styles.chip,
            !selectedType && styles.chipSelected,
            pressed && styles.chipPressed,
          ]}
          onPress={() => navigate(undefined)}
          accessibilityRole="button"
          accessibilityState={{ selected: !selectedType }}
          accessibilityLabel="전체 길흉"
        >
          <Text style={[styles.chipText, !selectedType && styles.chipTextSelected]}>
            전체
          </Text>
        </Pressable>

        {DREAM_TYPES.map(({ type, icon }) => {
          const selected = selectedType === type;
          const tone = getTypeTone(type, colors, selected);
          return (
            <Pressable
              key={type}
              style={({ pressed }) => [
                styles.chip,
                selected && {
                  backgroundColor: tone.bg,
                  borderColor: tone.border,
                },
                pressed && styles.chipPressed,
              ]}
              onPress={() => navigate(type)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${type} 필터`}
            >
              <Text
                style={[
                  styles.chipText,
                  selected && { color: tone.text, fontWeight: "700" },
                ]}
              >
                {icon} {type}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function getTypeTone(type: DreamType, colors: ThemeColors, selected: boolean) {
  if (!selected) {
    return { bg: colors.surface, border: colors.border, text: colors.textSecondary };
  }
  switch (type) {
    case "길몽":
      return { bg: colors.goodBg, border: colors.good, text: colors.good };
    case "흉몽":
      return { bg: colors.badBg, border: colors.bad, text: colors.bad };
    case "보통":
      return { bg: colors.neutralBg, border: colors.neutral, text: colors.neutral };
  }
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number },
  spacing: { sm: number; md: number }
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
