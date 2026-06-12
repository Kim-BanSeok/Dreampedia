import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { DreamListItem } from "@/components/DreamListItem";
import { SearchBar } from "@/components/SearchBar";
import { dreams } from "@/data/dreams";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

export default function DreamsScreen() {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );
  const sortedDreams = useMemo(
    () => [...dreams].sort((a, b) => a.title.localeCompare(b.title, "ko")),
    []
  );

  const renderItem = ({ item, index }: { item: Dream; index: number }) => (
    <DreamListItem dream={item} index={index} />
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={sortedDreams}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>모든 꿈해몽</Text>
            <Text style={styles.headerSubtitle}>
              총 {dreams.length}개 · 가나다순으로 모아봤어요
            </Text>
            <View style={styles.searchWrap}>
              <SearchBar />
            </View>
          </View>
        }
      />
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; xs: number; xxl: number }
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
      width: "100%",
    },
    header: {
      paddingTop: spacing.md,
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
      marginBottom: spacing.lg,
    },
    searchWrap: {
      marginBottom: spacing.md,
    },
  });
}
