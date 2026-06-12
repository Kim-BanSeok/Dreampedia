import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { useTheme } from "@/hooks/useTheme";
import {
  clearSearchHistory,
  getSearchHistory,
  removeSearchHistory,
} from "@/lib/searchHistory";
import { ThemeColors } from "@/constants/theme";

export function RecentSearchesPanel({ isWide = false }: { isWide?: boolean }) {
  const router = useRouter();
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow, isWide),
    [colors, borderRadius, spacing, shadow, isWide]
  );
  const [items, setItems] = useState<string[]>([]);

  const load = useCallback(async () => {
    setItems(await getSearchHistory());
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const handleRemove = async (query: string) => {
    setItems(await removeSearchHistory(query));
  };

  const handleClear = async () => {
    await clearSearchHistory();
    setItems([]);
  };

  const handlePress = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>최근 검색한 꿈</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>아직 검색 기록이 없어요</Text>
      ) : (
        items.map((query) => (
          <View key={query} style={styles.row}>
            <Pressable
              style={styles.rowPress}
              onPress={() => handlePress(query)}
              accessibilityRole="button"
              accessibilityLabel={`${query} 검색`}
            >
              <Text style={styles.clock}>🕐</Text>
              <Text style={styles.query} numberOfLines={1}>
                {query}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleRemove(query)}
              accessibilityRole="button"
              accessibilityLabel={`${query} 삭제`}
              hitSlop={8}
            >
              <Text style={styles.remove}>×</Text>
            </Pressable>
          </View>
        ))
      )}
      {items.length > 0 && (
        <Pressable
          style={styles.clearBtn}
          onPress={handleClear}
          accessibilityRole="button"
          accessibilityLabel="전체 삭제"
        >
          <Text style={styles.clearText}>🗑 전체 삭제</Text>
        </Pressable>
      )}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number },
  spacing: { sm: number; md: number; xs: number },
  shadow: { card?: object },
  isWide: boolean
) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: borderRadius.lg,
      ...(isWide ? { flex: 1, minWidth: 0 } : { width: "100%" }),
      padding: spacing.md,
      ...shadow.card,
    },
    title: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
      marginBottom: spacing.sm,
    },
    empty: {
      color: colors.textTertiary,
      fontSize: 13,
      lineHeight: 20,
      paddingVertical: spacing.sm,
    },
    row: {
      alignItems: "center",
      flexDirection: "row",
      marginBottom: spacing.xs,
    },
    rowPress: {
      alignItems: "center",
      flex: 1,
      flexDirection: "row",
      gap: spacing.xs,
      paddingVertical: 6,
    },
    clock: {
      fontSize: 12,
    },
    query: {
      color: colors.textSecondary,
      flex: 1,
      fontSize: 13,
      fontWeight: "500",
    },
    remove: {
      color: colors.textTertiary,
      fontSize: 18,
      paddingHorizontal: spacing.xs,
    },
    clearBtn: {
      alignItems: "center",
      borderTopColor: colors.borderLight,
      borderTopWidth: 1,
      marginTop: spacing.sm,
      paddingTop: spacing.sm,
    },
    clearText: {
      color: colors.textTertiary,
      fontSize: 12,
      fontWeight: "600",
    },
  });
}
