import { Link, Href } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: Href;
  style?: ViewStyle;
}

export function SectionTitle({
  title,
  subtitle,
  actionLabel,
  actionHref,
  style,
}: SectionTitleProps) {
  const { colors, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, spacing),
    [colors, spacing]
  );

  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {actionLabel && actionHref ? (
          <Link href={actionHref} asChild>
            <Pressable
              style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
              accessibilityRole="link"
              accessibilityLabel={actionLabel}
            >
              <Text style={styles.actionText}>{actionLabel} ›</Text>
            </Pressable>
          </Link>
        ) : null}
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  spacing: { xs: number; md: number; lg: number; sm: number }
) {
  return StyleSheet.create({
    container: {
      marginBottom: spacing.md,
      marginTop: spacing.lg,
    },
    row: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
    },
    title: {
      color: colors.text,
      flex: 1,
      fontSize: 18,
      fontWeight: "700",
      letterSpacing: -0.3,
    },
    action: {
      paddingHorizontal: spacing.xs,
      paddingVertical: spacing.xs,
    },
    actionPressed: {
      opacity: 0.7,
    },
    actionText: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
    subtitle: {
      color: colors.textTertiary,
      fontSize: 13,
      marginTop: spacing.xs,
    },
  });
}
