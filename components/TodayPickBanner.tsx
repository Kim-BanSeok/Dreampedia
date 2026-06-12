import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { DreamTypeBadge } from "@/components/DreamTypeBadge";
import { useTheme } from "@/hooks/useTheme";
import { getDreamEmoji } from "@/lib/dreamEmoji";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

interface TodayPickBannerProps {
  dreams: Dream[];
  isWide?: boolean;
}

export function TodayPickBanner({ dreams, isWide = false }: TodayPickBannerProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, isWide),
    [colors, borderRadius, spacing, isWide]
  );
  const [index, setIndex] = useState(0);
  const picks = dreams.slice(0, 5);
  const dream = picks[index] ?? picks[0];

  if (!dream) return null;

  const emoji = getDreamEmoji(dream);

  return (
    <View style={styles.wrap}>
      <LinearGradient
        colors={["#7DD3FC", "#6366F1"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.banner}
      >
        <Text style={styles.pickLabel}>오늘의 꿈해몽 PICK</Text>
        <View style={styles.row}>
          <Text style={styles.emoji}>{emoji}</Text>
          <View style={styles.body}>
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={1}>
                {dream.title}
              </Text>
              <DreamTypeBadge type={dream.type} size="sm" />
            </View>
            <Text style={styles.summary} numberOfLines={2}>
              {dream.summary}
            </Text>
            <Link href={`/dream/${dream.slug}`} asChild>
              <Pressable style={styles.cta} accessibilityRole="button" accessibilityLabel="자세히 보기">
                <Text style={styles.ctaText}>자세히 보기 →</Text>
              </Pressable>
            </Link>
          </View>
        </View>
        <View style={styles.dots}>
          {picks.map((item, i) => (
            <Pressable
              key={item.id}
              onPress={() => setIndex(i)}
              accessibilityRole="button"
              accessibilityLabel={`${i + 1}번째 PICK`}
            >
              <View style={[styles.dot, i === index && styles.dotActive]} />
            </Pressable>
          ))}
        </View>
      </LinearGradient>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number; full: number },
  spacing: { sm: number; md: number; xs: number },
  isWide: boolean
) {
  return StyleSheet.create({
    wrap: {
      ...(isWide ? { flex: 1, minWidth: 0 } : { width: "100%" }),
    },
    banner: {
      borderRadius: borderRadius.lg,
      minHeight: 200,
      padding: spacing.md,
    },
    pickLabel: {
      color: "rgba(255,255,255,0.85)",
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 0.5,
      marginBottom: spacing.sm,
    },
    row: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    emoji: {
      fontSize: 44,
      marginTop: 4,
    },
    body: {
      flex: 1,
    },
    titleRow: {
      alignItems: "center",
      flexDirection: "row",
      gap: spacing.xs,
      marginBottom: spacing.xs,
    },
    title: {
      color: colors.white,
      flex: 1,
      fontSize: 18,
      fontWeight: "800",
    },
    summary: {
      color: "rgba(255,255,255,0.9)",
      fontSize: 13,
      lineHeight: 20,
      marginBottom: spacing.sm,
    },
    cta: {
      alignSelf: "flex-start",
      backgroundColor: "rgba(255,255,255,0.22)",
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.sm + 4,
      paddingVertical: 6,
    },
    ctaText: {
      color: colors.white,
      fontSize: 12,
      fontWeight: "700",
    },
    dots: {
      flexDirection: "row",
      gap: 6,
      justifyContent: "center",
      marginTop: spacing.md,
    },
    dot: {
      backgroundColor: "rgba(255,255,255,0.35)",
      borderRadius: 3,
      height: 6,
      width: 6,
    },
    dotActive: {
      backgroundColor: colors.white,
      width: 16,
    },
  });
}
