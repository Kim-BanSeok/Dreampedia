import { useMemo } from "react";

import { useThemePreference } from "@/context/ThemePreferenceContext";
import {
  borderRadius,
  getShadow,
  getTheme,
  layout,
  spacing,
  ThemeColors,
} from "@/constants/theme";

export function useTheme() {
  const { scheme } = useThemePreference();
  const isDark = scheme === "dark";

  return useMemo(() => {
    const colors: ThemeColors = getTheme(scheme);
    return {
      scheme,
      isDark,
      colors,
      spacing,
      borderRadius,
      layout,
      shadow: getShadow(isDark),
    };
  }, [scheme, isDark]);
}
