import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ThemeColors } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import {
  DreamSectionTone,
  getDreamSectionIcon,
  getDreamSectionTone,
  parseDreamContent,
} from "@/lib/parseDreamContent";

interface DreamContentBodyProps {
  content: string;
}

export function DreamContentBody({ content }: DreamContentBodyProps) {
  const { colors, borderRadius, spacing } = useTheme();
  const parsed = useMemo(() => parseDreamContent(content), [content]);
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing),
    [colors, borderRadius, spacing]
  );

  if (parsed.sections.length === 0) {
    return (
      <Text style={styles.plainBody}>
        {parsed.intro.join("\n\n")}
      </Text>
    );
  }

  return (
    <View style={styles.wrap}>
      {parsed.intro.length > 0 ? (
        <View style={styles.introBox}>
          {parsed.intro.map((paragraph) => (
            <Text key={paragraph} style={styles.introText}>
              {paragraph}
            </Text>
          ))}
        </View>
      ) : null}

      {parsed.sections.map((section) => {
        const tone = getDreamSectionTone(section.title);
        const toneStyle = getToneStyles(tone, colors);

        return (
          <View
            key={section.title}
            style={[styles.section, { backgroundColor: toneStyle.bg, borderLeftColor: toneStyle.accent }]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>{getDreamSectionIcon(section.title)}</Text>
              <Text style={[styles.sectionTitle, { color: toneStyle.title }]}>
                {section.title}
              </Text>
            </View>
            {section.paragraphs.map((paragraph) => (
              <Text key={`${section.title}-${paragraph}`} style={styles.paragraph}>
                {paragraph}
              </Text>
            ))}
          </View>
        );
      })}

      {parsed.footnote ? (
        <View style={styles.footnoteBox}>
          <Text style={styles.footnoteText}>{parsed.footnote}</Text>
        </View>
      ) : null}
    </View>
  );
}

function getToneStyles(tone: DreamSectionTone, colors: ThemeColors) {
  switch (tone) {
    case "good":
      return { bg: colors.goodBg, accent: colors.good, title: colors.good };
    case "bad":
      return { bg: colors.badBg, accent: colors.bad, title: colors.bad };
    case "neutral":
      return { bg: colors.neutralBg, accent: colors.neutral, title: colors.text };
    default:
      return { bg: colors.surface, accent: colors.primary, title: colors.primaryDark };
  }
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { md: number; sm: number },
  spacing: { xs: number; sm: number; md: number }
) {
  return StyleSheet.create({
    wrap: {
      gap: spacing.sm,
    },
    plainBody: {
      color: colors.textSecondary,
      fontSize: 15,
      lineHeight: 26,
    },
    introBox: {
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.md,
      gap: spacing.sm,
      marginBottom: spacing.xs,
      padding: spacing.md,
    },
    introText: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "500",
      lineHeight: 24,
    },
    section: {
      borderLeftWidth: 3,
      borderRadius: borderRadius.md,
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    sectionHeader: {
      alignItems: "center",
      flexDirection: "row",
      gap: spacing.xs,
      marginBottom: spacing.xs,
    },
    sectionIcon: {
      fontSize: 14,
    },
    sectionTitle: {
      flex: 1,
      fontSize: 14,
      fontWeight: "800",
      letterSpacing: -0.2,
    },
    paragraph: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 24,
    },
    footnoteBox: {
      backgroundColor: colors.surface,
      borderColor: colors.borderLight,
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      marginTop: spacing.xs,
      padding: spacing.md,
    },
    footnoteText: {
      color: colors.textTertiary,
      fontSize: 13,
      fontStyle: "italic",
      lineHeight: 20,
    },
  });
}
