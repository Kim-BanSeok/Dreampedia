import { useCallback, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import { DreamListItem } from "@/components/DreamListItem";
import { useTabScreenPadding } from "@/hooks/useTabScreenPadding";
import { useTheme } from "@/hooks/useTheme";
import { getFavoriteSlugs } from "@/lib/favorites";
import { getDreamBySlug } from "@/lib/getDreamBySlug";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

export default function FavoritesTabScreen() {
  const { colors, layout, spacing } = useTheme();
  const tabPadding = useTabScreenPadding();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );
  const [dreams, setDreams] = useState<Dream[]>([]);

  const load = useCallback(async () => {
    const slugs = await getFavoriteSlugs();
    setDreams(slugs.map((slug) => getDreamBySlug(slug)).filter(Boolean) as Dream[]);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>즐겨찾기</Text>
        <Text style={styles.subtitle}>저장한 꿈해몽</Text>
      </View>
      {dreams.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>☆</Text>
          <Text style={styles.emptyTitle}>즐겨찾기한 꿈해몽이 없어요</Text>
          <Text style={styles.emptyText}>상세 화면에서 ♡ 버튼으로 저장할 수 있어요</Text>
        </View>
      ) : (
        <FlatList
          data={dreams}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => <DreamListItem dream={item} index={index} />}
          contentContainerStyle={[styles.list, { paddingBottom: tabPadding }]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; xxl: number; sm: number; xs: number }
) {
  return StyleSheet.create({
    safe: {
      backgroundColor: colors.background,
      flex: 1,
    },
    header: {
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
      marginBottom: spacing.xs,
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      marginBottom: spacing.md,
    },
    list: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      width: "100%",
    },
    empty: {
      alignItems: "center",
      flex: 1,
      justifyContent: "center",
      padding: spacing.lg,
    },
    emptyEmoji: {
      fontSize: 40,
      marginBottom: spacing.md,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: "700",
      marginBottom: spacing.xs,
    },
    emptyText: {
      color: colors.textSecondary,
      fontSize: 14,
      textAlign: "center",
    },
  });
}
