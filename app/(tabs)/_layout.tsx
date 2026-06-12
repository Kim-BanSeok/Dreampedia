import { Tabs } from "expo-router";
import { Platform, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";

const TAB_BAR_CONTENT = 56;

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    홈: "🏠",
    검색: "🔍",
    "즐겨찾기": "⭐",
    "꿈 일기": "📔",
    더보기: "☰",
  };
  return (
    <Text style={{ fontSize: focused ? 20 : 18, opacity: focused ? 1 : 0.55 }}>
      {icons[label] ?? "•"}
    </Text>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomInset =
    Platform.OS === "android" ? Math.max(insets.bottom, 8) : Math.max(insets.bottom, 24);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.borderLight,
          height: TAB_BAR_CONTENT + bottomInset,
          paddingBottom: bottomInset,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "홈",
          tabBarIcon: ({ focused }) => <TabIcon label="홈" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="search-tab"
        options={{
          title: "검색",
          tabBarIcon: ({ focused }) => <TabIcon label="검색" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="favorites-tab"
        options={{
          title: "즐겨찾기",
          tabBarIcon: ({ focused }) => <TabIcon label="즐겨찾기" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="diary"
        options={{
          title: "꿈 일기",
          tabBarIcon: ({ focused }) => <TabIcon label="꿈 일기" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "더보기",
          tabBarIcon: ({ focused }) => <TabIcon label="더보기" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
