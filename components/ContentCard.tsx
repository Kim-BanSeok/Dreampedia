import { ReactNode, useMemo } from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface ContentCardProps {
  title: string;
  children: ReactNode;
  accent?: boolean;
  style?: ViewStyle;
}

export function ContentCard({ title, children, accent, style }: ContentCardProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  return (
    <View style={[styles.card, accent && styles.accent, style]}>
      <Text style={[styles.title, accent && styles.titleAccent]}>{title}</Text>
      {children}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number },
  spacing: { sm: number; md: number; lg: number }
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
    accent: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    title: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: -0.2,
      marginBottom: spacing.sm,
    },
    titleAccent: {
      color: colors.primary,
    },
  });
}
