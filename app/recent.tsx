import { useCallback, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import { DreamListItem } from "@/components/DreamListItem";
import { useTheme } from "@/hooks/useTheme";
import { getRecentDreamSlugs } from "@/lib/recentDreams";
import { getDreamBySlug } from "@/lib/getDreamBySlug";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

export default function RecentDreamsScreen() {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );
  const [dreams, setDreams] = useState<Dream[]>([]);

  const load = useCallback(async () => {
    const slugs = await getRecentDreamSlugs();
    setDreams(slugs.map((slug) => getDreamBySlug(slug)).filter(Boolean) as Dream[]);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      {dreams.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🕐</Text>
          <Text style={styles.emptyTitle}>최근 본 꿈해몽이 없어요</Text>
          <Text style={styles.emptyText}>꿈해몽을 읽으면 여기에 표시됩니다</Text>
        </View>
      ) : (
        <FlatList
          data={dreams}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => <DreamListItem dream={item} index={index} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { lg: number; sm: number; xxl: number }
) {
  return StyleSheet.create({
    safe: {
      backgroundColor: colors.background,
      flex: 1,
    },
    list: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingBottom: spacing.xxl,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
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
      marginBottom: spacing.lg,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: "700",
      marginBottom: spacing.sm,
    },
    emptyText: {
      color: colors.textSecondary,
      fontSize: 14,
      textAlign: "center",
    },
  });
}
