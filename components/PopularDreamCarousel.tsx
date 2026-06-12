import { useCallback, useMemo, useRef, useState } from "react";
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { DreamCard } from "@/components/DreamCard";
import { useTheme } from "@/hooks/useTheme";
import { ThemeColors } from "@/constants/theme";
import { Dream } from "@/types/dream";

interface PopularDreamCarouselProps {
  dreams: Dream[];
}

const CARD_GAP = 14;
const SIDE_PEEK = 24;
const CAROUSEL_HEIGHT = 280;

export function PopularDreamCarousel({ dreams }: PopularDreamCarouselProps) {
  const { colors, layout, spacing } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, spacing),
    [colors, spacing]
  );
  const { width: screenWidth } = useWindowDimensions();
  const flatListRef = useRef<FlatList<Dream>>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollXRef = useRef(0);

  const contentWidth = Math.min(screenWidth, layout.maxWidth);
  const isWeb = Platform.OS === "web";
  const cardWidth = isWeb
    ? Math.min(172, contentWidth - spacing.lg * 2 - SIDE_PEEK)
    : contentWidth - spacing.lg * 2 - SIDE_PEEK;
  const snapInterval = cardWidth + CARD_GAP;

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    scrollXRef.current = x;
    const index = Math.round(x / snapInterval);
    setActiveIndex(Math.min(Math.max(index, 0), dreams.length - 1));
  };

  const scrollToIndex = useCallback(
    (index: number) => {
      const clamped = Math.min(Math.max(index, 0), dreams.length - 1);
      const offset = clamped * snapInterval;
      scrollXRef.current = offset;
      setActiveIndex(clamped);

      if (isWeb) {
        scrollViewRef.current?.scrollTo({ x: offset, animated: true });
        return;
      }

      flatListRef.current?.scrollToOffset({ offset, animated: true });
    },
    [dreams.length, isWeb, snapInterval]
  );

  const listContentStyle = useMemo(
    () => [styles.listContent, { paddingRight: spacing.lg + SIDE_PEEK }],
    [spacing.lg, styles.listContent]
  );

  const webScrollStyle = useMemo(
    () =>
      isWeb
        ? ({
            height: CAROUSEL_HEIGHT,
            flexGrow: 0,
            overflowX: "auto",
            overflowY: "hidden",
            overscrollBehaviorY: "auto",
            touchAction: "pan-x",
            WebkitOverflowScrolling: "touch",
          } as const)
        : { height: CAROUSEL_HEIGHT, flexGrow: 0 },
    [isWeb]
  );

  const renderCard = (item: Dream, index: number) => (
    <DreamCard
      key={item.id}
      dream={item}
      variant="carousel"
      index={index}
      style={{ width: cardWidth, marginRight: CARD_GAP }}
    />
  );

  return (
    <View style={styles.wrapper}>
      {isWeb ? (
        <ScrollView
          ref={scrollViewRef}
          horizontal
          style={webScrollStyle}
          contentContainerStyle={listContentStyle}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={snapInterval}
          snapToAlignment="start"
          disableIntervalMomentum
          onScroll={handleScroll}
          scrollEventThrottle={16}
          nestedScrollEnabled
        >
          {dreams.map(renderCard)}
        </ScrollView>
      ) : (
        <FlatList
          ref={flatListRef}
          data={dreams}
          horizontal
          keyExtractor={(item) => String(item.id)}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={snapInterval}
          snapToAlignment="start"
          disableIntervalMomentum
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={webScrollStyle}
          contentContainerStyle={listContentStyle}
          nestedScrollEnabled
          renderItem={({ item, index }) => renderCard(item, index)}
        />
      )}

      <View style={styles.dots} accessibilityLabel={`${activeIndex + 1}번째 카드`}>
        {dreams.slice(0, Math.min(dreams.length, 8)).map((dream, i) => (
          <Pressable
            key={dream.id}
            onPress={() => scrollToIndex(i)}
            accessibilityRole="button"
            accessibilityLabel={`${i + 1}번째 카드로 이동`}
          >
            <View style={[styles.dot, i === activeIndex && styles.dotActive]} />
          </Pressable>
        ))}
        {dreams.length > 8 && (
          <Text style={styles.dotMore}>+{dreams.length - 8}</Text>
        )}
      </View>
    </View>
  );
}

function createStyles(
  colors: ThemeColors,
  spacing: { xs: number; sm: number; md: number; lg: number }
) {
  return StyleSheet.create({
    wrapper: {
      marginHorizontal: -spacing.lg,
    },
    hintBar: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: spacing.sm,
      paddingHorizontal: spacing.lg,
    },
    hintText: {
      color: colors.textTertiary,
      flex: 1,
      fontSize: 13,
      fontWeight: "500",
      paddingRight: spacing.sm,
    },
    navGroup: {
      flexDirection: "row",
      gap: spacing.xs,
    },
    navBtn: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 10,
      borderWidth: 1,
      height: 36,
      justifyContent: "center",
      width: 36,
    },
    navBtnPressed: {
      backgroundColor: colors.primaryMuted,
      borderColor: colors.primaryLight,
    },
    navBtnDisabled: {
      opacity: 0.45,
    },
    navBtnText: {
      color: colors.primary,
      fontSize: 22,
      fontWeight: "600",
      lineHeight: 24,
      marginTop: -2,
    },
    navBtnTextDisabled: {
      color: colors.textTertiary,
    },
    listContent: {
      paddingLeft: spacing.lg,
      paddingVertical: spacing.xs,
    },
    dots: {
      alignItems: "center",
      flexDirection: "row",
      gap: 6,
      justifyContent: "center",
      marginTop: spacing.md,
      paddingHorizontal: spacing.lg,
    },
    dot: {
      backgroundColor: colors.border,
      borderRadius: 4,
      height: 6,
      width: 6,
    },
    dotActive: {
      backgroundColor: colors.primary,
      borderRadius: 3,
      width: 18,
    },
    dotMore: {
      color: colors.textTertiary,
      fontSize: 11,
      marginLeft: 4,
    },
  });
}
