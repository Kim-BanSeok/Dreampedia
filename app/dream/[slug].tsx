import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ContentCard } from "@/components/ContentCard";
import { DreamContentBody } from "@/components/DreamContentBody";
import { DisclaimerNotice } from "@/components/DisclaimerNotice";
import { DreamTypeBadge } from "@/components/DreamTypeBadge";
import { getCategoryLabel } from "@/data/categories";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { toggleFavorite, isFavorite } from "@/lib/favorites";
import { getDreamBySlug } from "@/lib/getDreamBySlug";
import { addRecentDream } from "@/lib/recentDreams";

export default function DreamDetailScreen() {
  const { colors, borderRadius, layout, shadow, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing),
    [colors, borderRadius, layout, spacing]
  );
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const dream = getDreamBySlug(slug ?? "");
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (!slug) return;
    addRecentDream(slug);
    isFavorite(slug).then(setIsFav);
  }, [slug]);

  if (!dream) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>꿈해몽을 찾을 수 없습니다.</Text>
        <Pressable
          style={[styles.backButton, shadow.card]}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
        >
          <Text style={styles.backButtonText}>뒤로가기</Text>
        </Pressable>
      </View>
    );
  }

  const categoryLabel = getCategoryLabel(dream.category) ?? dream.category;

  const handleFavorite = async () => {
    if (!slug) return;
    setIsFav(await toggleFavorite(slug));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable
            style={styles.backLink}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="뒤로가기"
          >
            <Text style={styles.backLinkText}>← 뒤로</Text>
          </Pressable>
          <Pressable
            style={[
              styles.favoriteButton,
              shadow.card,
              isFav && styles.favoriteButtonActive,
            ]}
            onPress={handleFavorite}
            accessibilityRole="button"
            accessibilityLabel="즐겨찾기"
            accessibilityState={{ selected: isFav }}
          >
            <Text style={styles.favoriteIcon}>{isFav ? "♥" : "♡"}</Text>
          </Pressable>
        </View>

        <View style={styles.hero}>
          <DreamTypeBadge type={dream.type} size="md" />
          <Text style={styles.title}>{dream.title}</Text>
          <Text style={styles.category}>{categoryLabel}</Text>
        </View>

        <ContentCard title="한줄 요약">
          <Text style={styles.summaryText}>{dream.summary}</Text>
        </ContentCard>

        <ContentCard title="상세 해몽">
          <DreamContentBody content={dream.content} />
        </ContentCard>

        <ContentCard title="조언" accent>
          <Text style={styles.bodyText}>{dream.advice}</Text>
        </ContentCard>

        <ContentCard title="관련 키워드">
          <View style={styles.tagRow}>
            {dream.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </ContentCard>

        <DisclaimerNotice />
      </View>
    </ScrollView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number; md: number },
  layout: { maxWidth: number },
  spacing: { xs: number; sm: number; md: number; lg: number; xxl: number }
) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.background,
      flex: 1,
    },
    content: {
      paddingBottom: spacing.xxl,
    },
    container: {
      alignSelf: "center",
      maxWidth: layout.maxWidth,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      width: "100%",
    },
    headerRow: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: spacing.md,
    },
    backLink: {
      paddingVertical: spacing.xs,
    },
    backLinkText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "600",
    },
    favoriteButton: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: borderRadius.full,
      height: 44,
      justifyContent: "center",
      width: 44,
    },
    favoriteButtonActive: {
      backgroundColor: colors.primaryLight,
    },
    favoriteIcon: {
      color: colors.primary,
      fontSize: 20,
    },
    favoriteHint: {
      color: colors.textTertiary,
      fontSize: 13,
      marginBottom: spacing.sm,
      textAlign: "right",
    },
    hero: {
      marginBottom: spacing.lg,
    },
    title: {
      color: colors.text,
      fontSize: 28,
      fontWeight: "800",
      letterSpacing: -0.5,
      marginBottom: spacing.xs,
      marginTop: spacing.sm,
    },
    category: {
      color: colors.primary,
      fontSize: 15,
      fontWeight: "600",
    },
    summaryText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "500",
      lineHeight: 26,
    },
    bodyText: {
      color: colors.textSecondary,
      fontSize: 15,
      lineHeight: 26,
    },
    tagRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
    },
    tag: {
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    tagText: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
    notFound: {
      alignItems: "center",
      backgroundColor: colors.background,
      flex: 1,
      justifyContent: "center",
      padding: spacing.lg,
    },
    notFoundText: {
      color: colors.textSecondary,
      fontSize: 16,
      marginBottom: spacing.lg,
      textAlign: "center",
    },
    backButton: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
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
