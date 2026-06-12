import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { DreamType } from "@/types/dream";

interface DreamTypeBadgeProps {
  type: DreamType;
  size?: "sm" | "md";
}

function getTypeStyle(type: DreamType, colors: ThemeColors) {
  switch (type) {
    case "길몽":
      return { backgroundColor: colors.goodBg, color: colors.good };
    case "흉몽":
      return { backgroundColor: colors.badBg, color: colors.bad };
    case "보통":
      return { backgroundColor: colors.neutralBg, color: colors.neutral };
  }
}

export function DreamTypeBadge({ type, size = "sm" }: DreamTypeBadgeProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(borderRadius, spacing),
    [borderRadius, spacing]
  );
  const typeStyle = getTypeStyle(type, colors);

  return (
    <View
      style={[
        styles.badge,
        size === "md" && styles.badgeMd,
        { backgroundColor: typeStyle.backgroundColor },
      ]}
    >
      <Text
        style={[
          styles.text,
          size === "md" && styles.textMd,
          { color: typeStyle.color },
        ]}
      >
        {type}
      </Text>
    </View>
  );
}

function createStyles(
  borderRadius: { full: number },
  spacing: { xs: number; sm: number; md: number }
) {
  return StyleSheet.create({
    badge: {
      alignSelf: "flex-start",
      borderRadius: borderRadius.full,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: spacing.xs,
    },
    badgeMd: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs + 2,
    },
    text: {
      fontSize: 12,
      fontWeight: "700",
    },
    textMd: {
      fontSize: 13,
    },
  });
}
