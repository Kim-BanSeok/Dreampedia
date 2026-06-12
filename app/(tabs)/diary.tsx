import { Link } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import { DiaryListItem } from "@/components/DiaryListItem";
import { useTabScreenPadding } from "@/hooks/useTabScreenPadding";
import { useTheme } from "@/hooks/useTheme";
import { getDiaryEntries } from "@/lib/dreamDiary";
import { ThemeColors } from "@/constants/theme";
import { DreamDiaryEntry } from "@/types/diary";

export default function DiaryScreen() {
  const { colors, borderRadius, layout, spacing, shadow } = useTheme();
  const tabPadding = useTabScreenPadding();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing, shadow),
    [colors, borderRadius, layout, spacing, shadow]
  );
  const [entries, setEntries] = useState<DreamDiaryEntry[]>([]);

  const load = useCallback(async () => {
    setEntries(await getDiaryEntries());
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>꿈 일기</Text>
          <Text style={styles.subtitle}>꾼 꿈을 기록하고 해몽과 연결해 보세요</Text>
        </View>
        <Link href="/diary/new" asChild>
          <Pressable
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="꿈 기록하기"
          >
            <Text style={styles.addBtnText}>+ 기록</Text>
          </Pressable>
        </Link>
      </View>

      {entries.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>📔</Text>
          <Text style={styles.emptyTitle}>아직 기록한 꿈이 없어요</Text>
          <Text style={styles.emptyText}>오늘 꾼 꿈을 첫 일기로 남겨 보세요</Text>
          <Link href="/diary/new" asChild>
            <Pressable style={styles.emptyBtn} accessibilityRole="button" accessibilityLabel="꿈 기록하기">
              <Text style={styles.emptyBtnText}>꿈 기록하기</Text>
            </Pressable>
          </Link>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <DiaryListItem entry={item} />}
          contentContainerStyle={[styles.list, { paddingBottom: tabPadding }]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number },
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; sm: number; xs: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    safe: {
      backgroundColor: colors.background,
      flex: 1,
    },
    header: {
      alignItems: "flex-start",
      alignSelf: "center",
      flexDirection: "row",
      gap: spacing.sm,
      justifyContent: "space-between",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      width: "100%",
    },
    headerText: {
      flex: 1,
      minWidth: 0,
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
      lineHeight: 20,
      marginBottom: spacing.md,
    },
    addBtn: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      marginTop: 4,
      paddingHorizontal: spacing.sm + 4,
      paddingVertical: spacing.sm,
      ...shadow.card,
    },
    addBtnText: {
      color: colors.white,
      fontSize: 13,
      fontWeight: "700",
    },
    list: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xs,
      width: "100%",
    },
    empty: {
      alignItems: "center",
      flex: 1,
      justifyContent: "center",
      padding: spacing.lg,
    },
    emptyEmoji: {
      fontSize: 48,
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
      marginBottom: spacing.lg,
      textAlign: "center",
    },
    emptyBtn: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm + 4,
    },
    emptyBtnText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: "700",
    },
  });
}
