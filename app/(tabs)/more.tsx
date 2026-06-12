import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTabScreenPadding } from "@/hooks/useTabScreenPadding";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

const MENU = [
  { href: "/settings", label: "설정", desc: "테마, 화면 설정", icon: "⚙" },
  { href: "/categories", label: "카테고리", desc: "주제별 꿈해몽", icon: "📂" },
  { href: "/dreams", label: "전체 꿈해몽", desc: "모든 해몽 보기", icon: "📖" },
] as const;

const LEGAL_MENU = [
  { href: "/privacy", label: "개인정보처리방침", desc: "데이터 처리 안내", icon: "🔒" },
  { href: "/legal", label: "이용 안내 및 면책", desc: "서비스 성격·면책 사항", icon: "📋" },
] as const;

export default function MoreScreen() {
  const { colors, borderRadius, layout, spacing, shadow } = useTheme();
  const tabPadding = useTabScreenPadding();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing, shadow),
    [colors, borderRadius, layout, spacing, shadow]
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabPadding }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>더보기</Text>
        {MENU.map((item) => (
          <Link key={item.href} href={item.href} asChild>
            <Pressable style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Text style={styles.rowIcon}>{item.icon}</Text>
              <View style={styles.rowBody}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowDesc}>{item.desc}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </Link>
        ))}

        <Text style={styles.sectionTitle}>정보</Text>
        {LEGAL_MENU.map((item) => (
          <Link key={item.href} href={item.href} asChild>
            <Pressable style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Text style={styles.rowIcon}>{item.icon}</Text>
              <View style={styles.rowBody}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowDesc}>{item.desc}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </Link>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number },
  layout: { maxWidth: number },
  spacing: { lg: number; md: number; sm: number; xxl: number },
  shadow: { card?: object }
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
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: "700",
      letterSpacing: 0.2,
      marginBottom: spacing.sm,
      marginTop: spacing.md,
    },
    row: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: borderRadius.lg,
      flexDirection: "row",
      marginBottom: spacing.sm,
      padding: spacing.md,
      ...shadow.card,
    },
    rowPressed: {
      backgroundColor: colors.primaryMuted,
    },
    rowIcon: {
      fontSize: 22,
      marginRight: spacing.md,
    },
    rowBody: {
      flex: 1,
    },
    rowLabel: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
    },
    rowDesc: {
      color: colors.textTertiary,
      fontSize: 13,
      marginTop: 2,
    },
    chevron: {
      color: colors.textTertiary,
      fontSize: 22,
    },
  });
}
