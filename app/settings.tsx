import { Link } from "expo-router";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { APP_LEGAL_NAME, APP_VERSION } from "@/constants/legal";
import { useThemePreference, ThemePreference } from "@/context/ThemePreferenceContext";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";

const OPTIONS: {
  value: ThemePreference;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    value: "system",
    label: "시스템 설정",
    description: "기기의 다크/라이트 모드를 따릅니다",
    icon: "📱",
  },
  {
    value: "light",
    label: "라이트 모드",
    description: "항상 밝은 테마로 표시합니다",
    icon: "☀️",
  },
  {
    value: "dark",
    label: "다크 모드",
    description: "항상 어두운 테마로 표시합니다",
    icon: "🌙",
  },
];

export default function SettingsScreen() {
  const { preference, setPreference } = useThemePreference();
  const { colors, borderRadius, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, borderRadius, layout, spacing),
    [colors, borderRadius, layout, spacing]
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.sectionLabel}>화면 테마</Text>
        <Text style={styles.sectionHint}>
          앱의 색상 테마를 선택하세요
        </Text>

        <View style={styles.optionList}>
          {OPTIONS.map((option) => {
            const selected = preference === option.value;
            return (
              <Pressable
                key={option.value}
                style={({ pressed }) => [
                  styles.option,
                  selected && styles.optionSelected,
                  pressed && styles.optionPressed,
                ]}
                onPress={() => setPreference(option.value)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={option.label}
              >
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <View style={styles.optionBody}>
                  <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
                    {option.label}
                  </Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>데이터</Text>
        <Text style={styles.sectionHint}>
          즐겨찾기·검색 기록·꿈 일기는 서버로 전송되지 않으며, 이 기기에만 저장됩니다.
          앱을 삭제하면 함께 삭제됩니다.
        </Text>

        <Text style={[styles.sectionLabel, styles.sectionLabelSpaced]}>정보</Text>
        <View style={styles.linkList}>
          <Link href="/privacy" asChild>
            <Pressable style={({ pressed }) => [styles.linkRow, pressed && styles.linkRowPressed]}>
              <Text style={styles.linkLabel}>개인정보처리방침</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </Link>
          <Link href="/legal" asChild>
            <Pressable style={({ pressed }) => [styles.linkRow, pressed && styles.linkRowPressed]}>
              <Text style={styles.linkLabel}>이용 안내 및 면책</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </Link>
        </View>

        <Text style={styles.appMeta}>
          {APP_LEGAL_NAME} v{APP_VERSION}
        </Text>
      </View>
    </ScrollView>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { full: number; lg: number; md: number },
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
    sectionLabel: {
      color: colors.text,
      fontSize: 20,
      fontWeight: "800",
      letterSpacing: -0.4,
      marginBottom: spacing.xs,
    },
    sectionLabelSpaced: {
      marginTop: spacing.lg,
    },
    sectionHint: {
      color: colors.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: spacing.lg,
    },
    optionList: {
      gap: spacing.sm,
    },
    option: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      flexDirection: "row",
      padding: spacing.md,
    },
    optionSelected: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primary,
    },
    optionPressed: {
      opacity: 0.92,
    },
    optionIcon: {
      fontSize: 24,
      marginRight: spacing.md,
    },
    optionBody: {
      flex: 1,
    },
    optionLabel: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: 2,
    },
    optionLabelSelected: {
      color: colors.primary,
    },
    optionDescription: {
      color: colors.textSecondary,
      fontSize: 13,
      lineHeight: 18,
    },
    radio: {
      alignItems: "center",
      borderColor: colors.border,
      borderRadius: borderRadius.full,
      borderWidth: 2,
      height: 22,
      justifyContent: "center",
      marginLeft: spacing.sm,
      width: 22,
    },
    radioSelected: {
      borderColor: colors.primary,
    },
    radioDot: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.full,
      height: 12,
      width: 12,
    },
    linkList: {
      gap: spacing.sm,
    },
    linkRow: {
      alignItems: "center",
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      flexDirection: "row",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    linkRowPressed: {
      backgroundColor: colors.primaryMuted,
    },
    linkLabel: {
      color: colors.text,
      flex: 1,
      fontSize: 15,
      fontWeight: "600",
    },
    chevron: {
      color: colors.textTertiary,
      fontSize: 20,
    },
    appMeta: {
      color: colors.textTertiary,
      fontSize: 12,
      marginTop: spacing.lg,
      textAlign: "center",
    },
  });
}
