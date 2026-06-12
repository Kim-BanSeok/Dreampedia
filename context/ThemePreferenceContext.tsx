import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useColorScheme } from "@/components/useColorScheme";
import { ColorScheme } from "@/constants/theme";

export type ThemePreference = "system" | "light" | "dark";

const STORAGE_KEY = "@dreampedia/theme-preference";

interface ThemePreferenceContextValue {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  scheme: ColorScheme;
  isReady: boolean;
}

const ThemePreferenceContext = createContext<ThemePreferenceContextValue | null>(
  null
);

function resolveScheme(
  preference: ThemePreference,
  systemScheme: ColorScheme
): ColorScheme {
  if (preference === "system") return systemScheme;
  return preference;
}

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme() as ColorScheme;
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored === "light" || stored === "dark" || stored === "system") {
          setPreferenceState(stored);
        }
      })
      .finally(() => setIsReady(true));
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    AsyncStorage.setItem(STORAGE_KEY, next);
  }, []);

  const scheme = resolveScheme(preference, systemScheme);

  const value = useMemo(
    () => ({ preference, setPreference, scheme, isReady }),
    [preference, setPreference, scheme, isReady]
  );

  return (
    <ThemePreferenceContext.Provider value={value}>
      {children}
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference() {
  const context = useContext(ThemePreferenceContext);
  if (!context) {
    throw new Error("useThemePreference must be used within ThemePreferenceProvider");
  }
  return context;
}
