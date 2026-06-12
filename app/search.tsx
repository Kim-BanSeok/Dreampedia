import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { CategoryFilterChips } from "@/components/CategoryFilterChips";
import { DreamListItem } from "@/components/DreamListItem";
import { DreamTypeFilterChips } from "@/components/DreamTypeFilterChips";
import { SearchBar } from "@/components/SearchBar";
import { getCategoryByName } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { dreams } from "@/data/dreams";
import { parseDreamType } from "@/lib/dreamType";
import { searchDreams } from "@/lib/searchDreams";
import { Dream } from "@/types/dream";

export default function SearchScreen() {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );
  const { q, category: categoryParam, type: typeParam } = useLocalSearchParams<{
    q?: string;
    category?: string;
    type?: string;
  }>();
  const query = typeof q === "string" ? q : "";
  const category =
    typeof categoryParam === "string" && getCategoryByName(categoryParam)
      ? categoryParam
      : undefined;
  const dreamType = parseDreamType(typeof typeParam === "string" ? typeParam : undefined);
  const categoryInfo = category ? getCategoryByName(category) : undefined;

  const results = useMemo(
    () => searchDreams(query, dreams, category, dreamType),
    [query, category, dreamType]
  );

  const hasFilter = Boolean(query.trim() || category || dreamType);
  const showResults = hasFilter && results.length > 0;
  const showEmptyResults = hasFilter && results.length === 0;

  const renderItem = ({ item, index }: { item: Dream; index: number }) => (
    <DreamListItem dream={item} index={index} />
  );

  const resultLabel = useMemo(() => {
    const parts: string[] = [];
    if (categoryInfo) parts.push(categoryInfo.label);
    if (dreamType) parts.push(dreamType);
    if (query.trim()) parts.push(`"${query.trim()}"`);
    parts.push(`${results.length}개`);
    return parts.join(" · ");
  }, [categoryInfo, dreamType, query, results.length]);

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <SearchBar
          initialQuery={query}
          category={category}
          type={dreamType}
          autoFocus={!query && !category && !dreamType}
        />
        <CategoryFilterChips
          selectedCategory={category}
          selectedType={dreamType}
          query={query}
        />
        <DreamTypeFilterChips
          selectedType={dreamType}
          selectedCategory={category}
          query={query}
        />

        {!hasFilter ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>꿈 키워드를 검색해 보세요</Text>
            <Text style={styles.emptyText}>
              키워드로 검색하거나{"\n"}카테고리를 선택해 꿈해몽을 찾을 수 있어요
            </Text>
          </View>
        ) : showEmptyResults ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>검색 결과가 없어요</Text>
            <Text style={styles.emptyText}>
              {categoryInfo || dreamType
                ? "다른 키워드나 필터로 다시 검색해 보세요"
                : "다른 키워드나 카테고리로 다시 검색해 보세요"}
            </Text>
          </View>
        ) : showResults ? (
          <>
            <Text style={styles.resultCount}>{resultLabel}</Text>
            <FlatList
              data={results}
              keyExtractor={(item) => String(item.id)}
              renderItem={renderItem}
              contentContainerStyle={styles.list}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            />
          </>
        ) : null}
      </View>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { sm: number; md: number; lg: number; xxl: number }
) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.background,
      flex: 1,
    },
    container: {
      alignSelf: "center",
      flex: 1,
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      width: "100%",
    },
    list: {
      paddingBottom: spacing.xxl,
      paddingTop: spacing.sm,
    },
    resultCount: {
      color: colors.textTertiary,
      fontSize: 13,
      fontWeight: "600",
      marginTop: spacing.lg,
    },
    emptyWrap: {
      alignItems: "center",
      marginTop: spacing.xxl,
      paddingHorizontal: spacing.lg,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "700",
      marginBottom: spacing.sm,
    },
    emptyText: {
      color: colors.textSecondary,
      fontSize: 15,
      lineHeight: 24,
      textAlign: "center",
    },
  });
}
