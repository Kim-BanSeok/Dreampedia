import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { dreams } from "@/data/dreams";

const PREVIEW_KEYWORDS = ["돼지꿈", "물꿈", "뱀꿈", "비행꿈"];

export function BrowseAllDreamsBox() {
  const router = useRouter();
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow),
    [colors, borderRadius, spacing, shadow]
  );

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push("/dreams")}
      accessibilityRole="button"
      accessibilityLabel={`꿈해몽 전체 보기, ${dreams.length}개`}
    >
      <View style={styles.accent} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>📖</Text>
          </View>
          <View style={styles.textWrap}>
            <Text style={styles.label}>꿈해몽 사전</Text>
            <Text style={styles.title}>전체 꿈해몽 보기</Text>
            <Text style={styles.desc}>총 {dreams.length}개 · 가나다순</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
        <View style={styles.chips}>
          {PREVIEW_KEYWORDS.map((keyword) => (
            <View key={keyword} style={styles.chip}>
              <Text style={styles.chipText}>#{keyword}</Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number; lg: number; full: number },
  spacing: { xs: number; sm: number; md: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      flexDirection: "row",
      marginBottom: spacing.md,
      marginTop: spacing.sm,
      overflow: "hidden",
      ...shadow.card,
    },
    pressed: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    accent: {
      alignSelf: "stretch",
      backgroundColor: colors.primary,
      opacity: 0.85,
      width: 4,
    },
    content: {
      flex: 1,
      minWidth: 0,
      padding: spacing.md,
    },
    header: {
      alignItems: "center",
      flexDirection: "row",
    },
    iconWrap: {
      alignItems: "center",
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.md,
      flexShrink: 0,
      height: 44,
      justifyContent: "center",
      marginRight: spacing.sm + 4,
      width: 44,
    },
    icon: {
      fontSize: 22,
    },
    textWrap: {
      flex: 1,
      minWidth: 0,
    },
    label: {
      color: colors.primary,
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 0.3,
      marginBottom: 2,
    },
    title: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: -0.3,
      marginBottom: 2,
    },
    desc: {
      color: colors.textSecondary,
      fontSize: 12,
      fontWeight: "500",
    },
    chevron: {
      color: colors.textTertiary,
      flexShrink: 0,
      fontSize: 24,
      fontWeight: "300",
      marginLeft: spacing.xs,
    },
    chips: {
      borderTopColor: colors.borderLight,
      borderTopWidth: 1,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.xs,
      marginTop: spacing.sm + 4,
      paddingTop: spacing.sm + 4,
    },
    chip: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 4,
    },
    chipText: {
      color: colors.textTertiary,
      fontSize: 11,
      fontWeight: "600",
    },
  });
}
