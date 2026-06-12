import { Platform, ViewStyle } from "react-native";

export interface ThemeColors {
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryMuted: string;
  heroGradientStart: string;
  heroGradientEnd: string;
  border: string;
  borderLight: string;
  surface: string;
  good: string;
  goodBg: string;
  bad: string;
  badBg: string;
  neutral: string;
  neutralBg: string;
  white: string;
}

export const lightColors: ThemeColors = {
  background: "#F5F3FF",
  card: "#FFFFFF",
  text: "#1E1B4B",
  textSecondary: "#64748B",
  textTertiary: "#94A3B8",
  primary: "#7C6CF6",
  primaryDark: "#5B4BD4",
  primaryLight: "#EDE9FE",
  primaryMuted: "#F3F0FF",
  heroGradientStart: "#DDD6FE",
  heroGradientEnd: "#EEF2FF",
  border: "#E8E5F5",
  borderLight: "#F1F0FB",
  surface: "#F8F7FC",
  good: "#16A34A",
  goodBg: "#ECFDF3",
  bad: "#EF4444",
  badBg: "#FEF2F2",
  neutral: "#64748B",
  neutralBg: "#F1F5F9",
  white: "#FFFFFF",
};

export const darkColors: ThemeColors = {
  background: "#0F1419",
  card: "#1A2332",
  text: "#F1F5F9",
  textSecondary: "#94A3B8",
  textTertiary: "#64748B",
  primary: "#9F94FF",
  primaryDark: "#7C6CF6",
  primaryLight: "#2E2A52",
  primaryMuted: "#252240",
  heroGradientStart: "#1E1B4B",
  heroGradientEnd: "#0F172A",
  border: "#2D3748",
  borderLight: "#374151",
  surface: "#151C28",
  good: "#4ADE80",
  goodBg: "#14532D33",
  bad: "#F87171",
  badBg: "#7F1D1D33",
  neutral: "#94A3B8",
  neutralBg: "#33415566",
  white: "#FFFFFF",
};

/** @deprecated use useTheme().colors instead */
export const colors = lightColors;

export type ColorScheme = "light" | "dark";

export function getTheme(scheme: ColorScheme): ThemeColors {
  return scheme === "dark" ? darkColors : lightColors;
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const borderRadius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  full: 999,
};

export const layout = {
  maxWidth: 768,
};

export function getShadow(isDark: boolean) {
  const shadowColor = isDark ? "#000000" : "#0F172A";
  const opacity = isDark ? 0.35 : 0.06;

  return {
    card: Platform.select<ViewStyle>({
      ios: {
        shadowColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: opacity,
        shadowRadius: 16,
      },
      android: { elevation: isDark ? 4 : 3 },
      default: {
        boxShadow: isDark
          ? "0 4px 24px rgba(0, 0, 0, 0.35)"
          : "0 4px 24px rgba(15, 23, 42, 0.06)",
      } as ViewStyle,
    }),
  };
}
