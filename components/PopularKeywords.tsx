import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { popularDreams } from "@/data/dreams";

const KEYWORDS = Array.from(
  new Set(
    popularDreams.flatMap((dream) =>
      dream.tags.filter((tag) => tag.endsWith("꿈") && tag.length <= 12)
    )
  )
).slice(0, 10);

export function PopularKeywords() {
  const router = useRouter();
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>많이 찾는 꿈 키워드</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {KEYWORDS.map((keyword) => (
          <Pressable
            key={keyword}
            style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
            onPress={() => router.push(`/search?q=${encodeURIComponent(keyword)}`)}
            accessibilityRole="button"
            accessibilityLabel={`${keyword} 검색`}
          >
            <Text style={styles.chipText}>#{keyword}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number },
  spacing: { sm: number; md: number; lg: number }
) {
  return StyleSheet.create({
    wrap: {
      marginBottom: spacing.lg,
    },
    title: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: spacing.sm,
    },
    scrollContent: {
      gap: spacing.sm,
      paddingRight: spacing.sm,
    },
    chip: {
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    chipPressed: {
      backgroundColor: colors.primaryLight,
    },
    chipText: {
      color: colors.primaryDark,
      fontSize: 13,
      fontWeight: "600",
    },
  });
}
