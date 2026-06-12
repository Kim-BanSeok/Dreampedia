import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { DISCLAIMER_SHORT } from "@/constants/legal";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface DisclaimerNoticeProps {
  showDetailLink?: boolean;
}

export function DisclaimerNotice({ showDetailLink = true }: DisclaimerNoticeProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  return (
    <View style={styles.box}>
      <Text style={styles.label}>안내</Text>
      <Text style={styles.text}>{DISCLAIMER_SHORT}</Text>
      {showDetailLink ? (
        <Link href="/legal" asChild>
          <Pressable style={styles.link} accessibilityRole="link">
            <Text style={styles.linkText}>이용 안내 및 면책 전문 보기</Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number },
  spacing: { xs: number; sm: number; md: number }
) {
  return StyleSheet.create({
    box: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      marginTop: spacing.sm,
      padding: spacing.md,
    },
    label: {
      color: colors.textTertiary,
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 0.3,
      marginBottom: spacing.xs,
    },
    text: {
      color: colors.textTertiary,
      fontSize: 12,
      lineHeight: 18,
    },
    link: {
      marginTop: spacing.sm,
    },
    linkText: {
      color: colors.primary,
      fontSize: 12,
      fontWeight: "600",
    },
  });
}
