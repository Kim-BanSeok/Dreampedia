import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { CategoryHeader } from "@/components/CategoryHeader";
import { DreamListItem } from "@/components/DreamListItem";
import { getCategoryByName } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { getDreamsByCategory } from "@/lib/getDreamsByCategory";
import { Dream } from "@/types/dream";

export default function CategoryScreen() {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, layout, spacing),
    [colors, layout, spacing]
  );
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name: string }>();
  const category = getCategoryByName(name ?? "");
  const categoryDreams = getDreamsByCategory(name ?? "");

  if (!category) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundEmoji}>🔍</Text>
        <Text style={styles.notFoundText}>카테고리를 찾을 수 없습니다.</Text>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
        >
          <Text style={styles.backButtonText}>← 뒤로가기</Text>
        </Pressable>
      </View>
    );
  }

  const renderItem = ({ item, index }: { item: Dream; index: number }) => (
    <DreamListItem dream={item} index={index} />
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: category.label,
          headerBackTitle: "뒤로",
        }}
      />
      <View style={styles.screen}>
        <FlatList
          data={categoryDreams}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          ListHeaderComponent={
            <View style={styles.headerWrap}>
              <CategoryHeader
                categoryName={category.name}
                label={category.label}
                dreams={categoryDreams}
              />
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyEmoji}>📭</Text>
              <Text style={styles.emptyTitle}>아직 꿈해몽이 없어요</Text>
              <Text style={styles.emptyText}>
                이 카테고리에 등록된 해몽이 없습니다.
              </Text>
            </View>
          }
          contentContainerStyle={[
            styles.list,
            categoryDreams.length === 0 && styles.listEmpty,
          ]}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </>
  );
}

function createStyles(
  colors: ThemeColors,
  layout: { maxWidth: number },
  spacing: { xs: number; md: number; lg: number; xl: number; xxl: number }
) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.background,
      flex: 1,
    },
    headerWrap: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      width: "100%",
    },
    list: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingBottom: spacing.xxl,
      paddingHorizontal: spacing.lg,
      width: "100%",
    },
    listEmpty: {
      flexGrow: 1,
    },
    emptyWrap: {
      alignItems: "center",
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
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
      lineHeight: 22,
      textAlign: "center",
    },
    notFound: {
      alignItems: "center",
      backgroundColor: colors.background,
      flex: 1,
      justifyContent: "center",
      padding: spacing.lg,
    },
    notFoundEmoji: {
      fontSize: 40,
      marginBottom: spacing.md,
    },
    notFoundText: {
      color: colors.textSecondary,
      fontSize: 16,
      marginBottom: spacing.lg,
      textAlign: "center",
    },
    backButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    backButtonText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: "700",
    },
  });
}
