import { useMemo } from "react";
import { ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";

import { BrowseAllDreamsBox } from "@/components/BrowseAllDreamsBox";
import { CategoryList } from "@/components/CategoryList";
import { HomeHero } from "@/components/HomeHero";
import { PopularDreamCarousel } from "@/components/PopularDreamCarousel";
import { PopularKeywords } from "@/components/PopularKeywords";
import { RecentSearchesPanel } from "@/components/RecentSearchesPanel";
import { SearchBar } from "@/components/SearchBar";
import { SectionTitle } from "@/components/SectionTitle";
import { TodayPickBanner } from "@/components/TodayPickBanner";
import { useTabScreenPadding } from "@/hooks/useTabScreenPadding";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { popularDreams } from "@/data/dreams";

export default function HomeScreen() {
  const { colors, layout, spacing } = useTheme();
  const tabPadding = useTabScreenPadding();
  const { width } = useWindowDimensions();
  const isWide = width >= 640;
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: tabPadding }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
    >
      <HomeHero>
        <SearchBar variant="hero" />
      </HomeHero>

      <View style={styles.body}>
        <SectionTitle
          title="카테고리"
          actionLabel="전체 보기"
          actionHref="/categories"
        />
        <CategoryList />

        <SectionTitle
          title="인기 꿈해몽"
          subtitle="많이 찾는 꿈 TOP"
        />
        <PopularDreamCarousel dreams={popularDreams} />

        <BrowseAllDreamsBox />

        <View style={[styles.pickRow, isWide && styles.pickRowWide]}>
          <TodayPickBanner dreams={popularDreams} isWide={isWide} />
          <RecentSearchesPanel isWide={isWide} />
        </View>

        <PopularKeywords />
      </View>
    </ScrollView>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { lg: number; xxl: number; md: number; sm: number }
) {
  return StyleSheet.create({
    scroll: {
      backgroundColor: colors.background,
      flex: 1,
    },
    body: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      width: "100%",
    },
    pickRow: {
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    pickRowWide: {
      alignItems: "stretch",
      flexDirection: "row",
      gap: spacing.md,
    },
  });
}
