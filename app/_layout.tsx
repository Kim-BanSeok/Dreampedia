import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";
import { Analytics } from "@vercel/analytics/react";

import { ThemePreferenceProvider } from "@/context/ThemePreferenceContext";
import { useTheme } from "@/hooks/useTheme";

export {
  ErrorBoundary,
} from "expo-router";

function RootLayoutNav() {
  const { colors, isDark } = useTheme();

  return (
    <>
      {Platform.OS === "web" && <Analytics />}
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerShadowVisible: false,
          headerTintColor: colors.primary,
          headerTitleStyle: {
            color: colors.text,
            fontWeight: "700",
            fontSize: 17,
          },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="search" options={{ title: "검색 결과" }} />
        <Stack.Screen
          name="dream/[slug]"
          options={{ title: "꿈해몽", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="dreams"
          options={{ title: "꿈해몽", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen name="category/[name]" options={{ title: "카테고리" }} />
        <Stack.Screen
          name="categories"
          options={{ title: "카테고리", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="settings"
          options={{ title: "설정", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="privacy"
          options={{ title: "개인정보처리방침", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="legal"
          options={{ title: "이용 안내", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="recent"
          options={{ title: "최근 본 꿈", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="diary/new"
          options={{ title: "꿈 기록", headerBackTitle: "뒤로" }}
        />
        <Stack.Screen
          name="diary/[id]"
          options={{ title: "꿈 일기", headerBackTitle: "뒤로" }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemePreferenceProvider>
      <RootLayoutNav />
    </ThemePreferenceProvider>
  );
}
