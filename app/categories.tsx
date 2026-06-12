import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { CategoryListItem } from "@/components/CategoryListItem";
import { categories } from "@/data/categories";
import { dreams } from "@/data/dreams";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

function getDreamCount(categoryName: string) {
  return dreams.filter((dream) => dream.category === categoryName).length;
}

export default function CategoriesScreen() {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );

  const totalDreams = dreams.length;

  return (
    <View style={styles.screen}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>모든 카테고리</Text>
            <Text style={styles.headerSubtitle}>
              {categories.length}개 주제 · 총 {totalDreams}개의 꿈해몽
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <CategoryListItem
            category={item}
            dreamCount={getDreamCount(item.name)}
          />
        )}
      />
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { md: number; lg: number; sm: number; xs: number; xxl: number }
) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.background,
      flex: 1,
    },
    list: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingBottom: spacing.xxl,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      width: "100%",
    },
    header: {
      marginBottom: spacing.lg,
    },
    headerTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
      letterSpacing: -0.5,
      marginBottom: spacing.xs,
    },
    headerSubtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
    },
  });
}
