import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { ReactNode, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { APP_BRAND_EN, APP_BRAND_KO } from "@/constants/legal";
import { ThemeColors } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface HomeHeroProps {
  children?: ReactNode;
}

export function HomeHero({ children }: HomeHeroProps) {
  const insets = useSafeAreaInsets();
  const { colors, spacing, isDark } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, spacing, insets.top, isDark),
    [colors, spacing, insets.top, isDark],
  );

  return (
    <LinearGradient
      colors={[colors.heroGradientStart, colors.heroGradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.decorMoonWrap} pointerEvents="none">
        <View style={styles.decorMoonGlow} />
        <Text style={styles.decorMoon}>🌙</Text>
      </View>
      <Text style={styles.decorStar1}>✦</Text>
      <Text style={styles.decorStar2}>✧</Text>

      <View style={styles.topActions}>
        <Link href="/(tabs)/favorites-tab" asChild>
          <Pressable
            style={styles.actionPill}
            accessibilityRole="button"
            accessibilityLabel="즐겨찾기"
          >
            <Text style={styles.actionIcon}>☆</Text>
            <Text style={styles.actionText}>즐겨찾기</Text>
          </Pressable>
        </Link>
        <Link href="/recent" asChild>
          <Pressable
            style={styles.actionPill}
            accessibilityRole="button"
            accessibilityLabel="최근 본 꿈"
          >
            <Text style={styles.actionIcon}>🕐</Text>
            <Text style={styles.actionText}>최근 본 꿈</Text>
          </Pressable>
        </Link>
      </View>

      <Text style={styles.brand}>
        <Text style={styles.brandAccent}>{APP_BRAND_EN}</Text>
        <Text style={styles.brandSuffix}> {APP_BRAND_KO}</Text>
      </Text>
      <Text style={styles.subtitle}>
        오늘 꾼 꿈, 어떤 의미일까요?{"\n"}당신의 꿈이 전하는 메시지를
        찾아보세요.
      </Text>

      {children ? <View style={styles.searchSlot}>{children}</View> : null}
    </LinearGradient>
  );
}

function createStyles(
  colors: ThemeColors,
  spacing: { md: number; lg: number; sm: number; xs: number },
  topInset: number,
  isDark: boolean,
) {
  return StyleSheet.create({
    gradient: {
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
      overflow: "hidden",
      paddingBottom: spacing.lg,
      paddingHorizontal: spacing.lg,
      paddingTop: topInset + spacing.md,
      position: "relative",
    },
    decorMoonWrap: {
      alignItems: "center",
      height: 84,
      justifyContent: "center",
      position: "absolute",
      right: 16,
      top: topInset + 40,
      width: 84,
    },
    decorMoonGlow: {
      backgroundColor: isDark
        ? "rgba(159,148,255,0.28)"
        : "rgba(255,255,255,0.65)",
      borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.9)",
      borderRadius: 999,
      borderWidth: 1,
      height: 84,
      position: "absolute",
      width: 84,
    },
    decorMoon: {
      fontSize: 46,
      opacity: isDark ? 1 : 0.9,
      textShadowColor: isDark
        ? "rgba(159,148,255,0.6)"
        : "rgba(124,108,246,0.35)",
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 12,
    },
    decorStar1: {
      color: isDark ? "#C4B5FD" : colors.primary,
      fontSize: 16,
      opacity: isDark ? 0.85 : 0.55,
      position: "absolute",
      right: 108,
      top: topInset + 32,
    },
    decorStar2: {
      color: isDark ? "#A5B4FC" : colors.primaryDark,
      fontSize: 20,
      opacity: isDark ? 0.7 : 0.4,
      position: "absolute",
      right: 40,
      top: topInset + 118,
    },
    topActions: {
      flexDirection: "row",
      gap: spacing.sm,
      justifyContent: "flex-end",
      marginBottom: spacing.lg,
    },
    actionPill: {
      alignItems: "center",
      backgroundColor: "rgba(255,255,255,0.75)",
      borderRadius: 999,
      flexDirection: "row",
      gap: 4,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 6,
    },
    actionIcon: {
      fontSize: 13,
    },
    actionText: {
      color: colors.textSecondary,
      fontSize: 12,
      fontWeight: "600",
    },
    brand: {
      fontSize: 30,
      fontWeight: "800",
      letterSpacing: -0.8,
      marginBottom: spacing.sm,
    },
    brandAccent: {
      color: colors.primaryDark,
    },
    brandSuffix: {
      color: colors.primary,
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.md,
    },
    searchSlot: {
      marginTop: spacing.xs,
    },
  });
}
