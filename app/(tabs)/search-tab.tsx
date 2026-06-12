import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CategoryFilterChips } from "@/components/CategoryFilterChips";
import { DreamTypeFilterChips } from "@/components/DreamTypeFilterChips";
import { PopularKeywords } from "@/components/PopularKeywords";
import { SearchBar } from "@/components/SearchBar";
import { useTabScreenPadding } from "@/hooks/useTabScreenPadding";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

export default function SearchTabScreen() {
  const { colors, layout, spacing } = useTheme();
  const tabPadding = useTabScreenPadding();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabPadding }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>꿈해몽 검색</Text>
        <Text style={styles.subtitle}>키워드, 카테고리, 길흉으로 꿈해몽을 찾아보세요</Text>
        <SearchBar autoFocus={false} />
        <CategoryFilterChips />
        <DreamTypeFilterChips />
        <PopularKeywords />
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; sm: number; xxl: number; xs: number }
) {
  return StyleSheet.create({
    safe: {
      backgroundColor: colors.background,
      flex: 1,
    },
    content: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      width: "100%",
    },
    title: {
      color: colors.text,
      fontSize: 24,
      fontWeight: "800",
      letterSpacing: -0.5,
      marginBottom: spacing.xs,
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.lg,
    },
  });
}
