import { Link } from "expo-router";
import { useMemo } from "react";
import { Platform, Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";

import { DreamTypeBadge } from "@/components/DreamTypeBadge";
import { getCategoryLabel } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { getDreamEmoji } from "@/lib/dreamEmoji";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

interface DreamCardProps {
  dream: Dream;
  variant?: "list" | "carousel";
  index?: number;
  style?: ViewStyle;
}

export function DreamCard({ dream, variant = "list", index, style }: DreamCardProps) {
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow),
    [colors, borderRadius, spacing, shadow]
  );
  const categoryLabel = getCategoryLabel(dream.category) ?? dream.category;
  const isCarousel = variant === "carousel";
  const emoji = getDreamEmoji(dream);

  return (
    <Link href={`/dream/${dream.slug}`} asChild>
      <Pressable
        {...(isCarousel && Platform.OS === "web" ? { delayPressIn: 120 } : {})}
        style={({ pressed }) => [
          styles.card,
          isCarousel && styles.cardCarousel,
          pressed && styles.pressed,
          style,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${dream.title} 해몽 보기`}
      >
        {isCarousel && index !== undefined && (
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>{index + 1}</Text>
          </View>
        )}

        {isCarousel ? (
          <>
            <View style={styles.illustrationWrap}>
              <Text style={styles.emoji}>{emoji}</Text>
            </View>
            <View style={styles.carouselBody}>
              <View style={styles.carouselTitleRow}>
                <Text style={styles.carouselTitle} numberOfLines={1}>
                  {dream.title.replace(/ 꿈$/, "꿈")}
                </Text>
                <DreamTypeBadge type={dream.type} />
              </View>
              <Text style={styles.summary} numberOfLines={2}>
                {dream.summary}
              </Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.header}>
              <DreamTypeBadge type={dream.type} />
            </View>
            <Text style={styles.title}>{dream.title}</Text>
            <Text style={styles.category}>{categoryLabel}</Text>
            <Text style={styles.summary} numberOfLines={2}>
              {dream.summary}
            </Text>
          </>
        )}
      </Pressable>
    </Link>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { sm: number; lg: number; md: number },
  spacing: { xs: number; sm: number; md: number; lg: number },
  shadow: { card?: object }
) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      marginBottom: spacing.md,
      padding: spacing.lg,
    },
    cardCarousel: {
      marginBottom: 0,
      minHeight: 268,
      overflow: "hidden",
      padding: 0,
      position: "relative",
      ...shadow.card,
    },
    pressed: {
      opacity: 0.96,
      transform: [{ scale: 0.99 }],
    },
    rankBadge: {
      alignItems: "center",
      backgroundColor: colors.primary,
      borderRadius: borderRadius.sm,
      height: 26,
      justifyContent: "center",
      left: spacing.sm + 2,
      position: "absolute",
      top: spacing.sm + 2,
      width: 26,
      zIndex: 2,
    },
    rankText: {
      color: colors.white,
      fontSize: 12,
      fontWeight: "800",
    },
    illustrationWrap: {
      alignItems: "center",
      backgroundColor: colors.primaryMuted,
      height: 120,
      justifyContent: "center",
    },
    emoji: {
      fontSize: 56,
    },
    carouselBody: {
      padding: spacing.sm + 4,
    },
    carouselTitleRow: {
      alignItems: "center",
      flexDirection: "row",
      gap: spacing.xs,
      justifyContent: "space-between",
      marginBottom: spacing.xs,
    },
    carouselTitle: {
      color: colors.text,
      flex: 1,
      fontSize: 15,
      fontWeight: "700",
      letterSpacing: -0.3,
    },
    header: {
      flexDirection: "row",
      marginBottom: spacing.sm,
    },
    title: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "700",
      letterSpacing: -0.4,
      marginBottom: spacing.xs,
    },
    category: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: spacing.sm,
    },
    summary: {
      color: colors.textSecondary,
      fontSize: 12,
      lineHeight: 18,
    },
  });
}
