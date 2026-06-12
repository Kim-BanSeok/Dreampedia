import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useMemo } from "react";

import { LegalSection } from "@/constants/legal";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

interface LegalDocumentScreenProps {
  title: string;
  subtitle: string;
  sections: LegalSection[];
  footerNote?: string;
}

export function LegalDocumentScreen({
  title,
  subtitle,
  sections,
  footerNote,
}: LegalDocumentScreenProps) {
  const { colors, borderRadius, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing),
    [colors, borderRadius, layout, spacing]
  );

  const openUrl = (url: string) => {
    if (url.startsWith("http")) {
      Linking.openURL(url);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.paragraphs.map((paragraph, index) => {
              const isUrl = paragraph.startsWith("http");
              if (isUrl) {
                return (
                  <Pressable key={index} onPress={() => openUrl(paragraph)}>
                    <Text style={styles.link}>{paragraph}</Text>
                  </Pressable>
                );
              }
              return (
                <Text key={index} style={styles.paragraph}>
                  {paragraph}
                </Text>
              );
            })}
            {section.bullets?.map((bullet) => (
              <View key={bullet} style={styles.bulletRow}>
                <Text style={styles.bulletMark}>•</Text>
                <Text style={styles.bulletText}>{bullet}</Text>
              </View>
            ))}
          </View>
        ))}

        {footerNote ? <Text style={styles.footer}>{footerNote}</Text> : null}
      </View>
    </ScrollView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { lg: number },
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
      paddingTop: spacing.md,
      width: "100%",
    },
    title: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "800",
      letterSpacing: -0.4,
      marginBottom: spacing.xs,
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.lg,
    },
    section: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      marginBottom: spacing.md,
      padding: spacing.lg,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: spacing.sm,
    },
    paragraph: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.sm,
    },
    bulletRow: {
      flexDirection: "row",
      marginBottom: spacing.xs,
      paddingLeft: spacing.xs,
    },
    bulletMark: {
      color: colors.primary,
      fontSize: 14,
      lineHeight: 22,
      marginRight: spacing.sm,
    },
    bulletText: {
      color: colors.textSecondary,
      flex: 1,
      fontSize: 14,
      lineHeight: 22,
    },
    link: {
      color: colors.primary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.sm,
      textDecorationLine: "underline",
    },
    footer: {
      color: colors.textTertiary,
      fontSize: 12,
      lineHeight: 18,
      marginTop: spacing.sm,
      textAlign: "center",
    },
  });
}
