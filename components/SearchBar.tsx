import { Href, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { addSearchHistory } from "@/lib/searchHistory";
import { ThemeColors } from "@/constants/theme";
import { DreamType } from "@/types/dream";

interface SearchBarProps {
  initialQuery?: string;
  category?: string;
  type?: DreamType;
  autoFocus?: boolean;
  variant?: "default" | "hero";
}

const SEARCH_HEIGHT = 52;

export function SearchBar({
  initialQuery = "",
  category,
  type,
  autoFocus = false,
  variant = "default",
}: SearchBarProps) {
  const router = useRouter();
  const { colors, borderRadius, spacing, shadow } = useTheme();
  const isHero = variant === "hero";
  const styles = useMemo(
    () => createStyles(colors, borderRadius, spacing, shadow, isHero),
    [colors, borderRadius, spacing, shadow, isHero]
  );
  const [query, setQuery] = useState(initialQuery);
  const [focused, setFocused] = useState(false);

  const buildSearchUrl = (searchQuery: string) => {
    const params = new URLSearchParams();
    params.set("q", searchQuery);
    if (category) params.set("category", category);
    if (type) params.set("type", type);
    return `/search?${params.toString()}`;
  };

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    await addSearchHistory(trimmed);
    router.push(buildSearchUrl(trimmed) as Href);
  };

  return (
    <View style={[styles.wrap, focused && !isHero && styles.wrapFocused]}>
      <View style={styles.container}>
        {!isHero && (
          <View style={styles.searchIconWrap}>
            <Text style={styles.searchIcon} accessibilityElementsHidden>
              ⌕
            </Text>
          </View>
        )}
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="돼지꿈, 뱀꿈, 이빨 빠지는 꿈..."
          placeholderTextColor={colors.textTertiary}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoFocus={autoFocus}
          accessibilityLabel="꿈해몽 검색"
          accessibilityHint="키워드를 입력하고 검색하세요"
        />
        <Pressable
          style={({ pressed }) => [
            styles.searchBtn,
            isHero && styles.searchBtnHero,
            pressed && styles.searchBtnPressed,
          ]}
          onPress={handleSearch}
          accessibilityRole="button"
          accessibilityLabel="검색"
        >
          <Text style={styles.searchBtnIcon}>⌕</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  borderRadius: { sm: number; md: number; full: number },
  spacing: { sm: number; md: number },
  shadow: { card?: object },
  isHero: boolean
) {
  return StyleSheet.create({
    wrap: {
      borderRadius: borderRadius.full,
    },
    wrapFocused: {
      backgroundColor: colors.primaryMuted,
      borderRadius: borderRadius.full,
    },
    container: {
      alignItems: "center",
      backgroundColor: colors.white,
      borderRadius: borderRadius.full,
      flexDirection: "row",
      height: SEARCH_HEIGHT,
      paddingLeft: isHero ? spacing.md + 4 : spacing.md,
      paddingRight: 4,
      ...(isHero ? shadow.card : {}),
    },
    searchIconWrap: {
      alignItems: "center",
      height: 24,
      justifyContent: "center",
      marginRight: spacing.sm,
      width: 24,
    },
    searchIcon: {
      color: colors.textTertiary,
      fontSize: 22,
      fontWeight: "300",
    },
    input: {
      color: colors.text,
      flex: 1,
      fontSize: 15,
      fontWeight: "500",
      height: SEARCH_HEIGHT,
      paddingVertical: 0,
    },
    searchBtn: {
      alignItems: "center",
      backgroundColor: colors.primary,
      borderRadius: borderRadius.full,
      height: SEARCH_HEIGHT - 8,
      justifyContent: "center",
      width: SEARCH_HEIGHT - 8,
    },
    searchBtnHero: {
      backgroundColor: colors.primaryDark,
    },
    searchBtnPressed: {
      opacity: 0.92,
    },
    searchBtnIcon: {
      color: colors.white,
      fontSize: 20,
      fontWeight: "600",
    },
  });
}
