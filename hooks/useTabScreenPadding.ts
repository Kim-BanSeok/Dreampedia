import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { spacing } from "@/constants/theme";

/** inset 미보고 시 Android 3-button nav 대략 높이 */
const ANDROID_NAV_FALLBACK = 48;

/**
 * 탭 화면 ScrollView·FlatList 하단 여백.
 * 탭바 높이(시스템 nav inset 포함) + 여유 공간.
 */
export function useTabScreenPadding(extra = spacing.md) {
  const tabBarHeight = useBottomTabBarHeight();
  const { bottom } = useSafeAreaInsets();

  let padding = tabBarHeight + extra;

  // inset이 0으로 나오는 Android 기기 대비
  if (Platform.OS === "android" && bottom === 0) {
    padding += ANDROID_NAV_FALLBACK;
  }

  return padding;
}
