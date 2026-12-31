import { type ReactNode, useEffect } from "react";
import {
  type DimensionValue,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
  useWindowDimensions,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

export interface AppSkeletonGroupProps {
  label?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface AppSkeletonProps {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface AppSkeletonTextProps {
  lines?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Groups loading skeleton elements under a single accessibility label.
 * Ported from blood-route-kit's `skeletons`.
 */
export function AppSkeletonGroup({
  label = "Loading",
  children,
  style,
  testID,
}: AppSkeletonGroupProps) {
  return (
    <View
      accessible
      {...testProps(testID, label)}
      style={[styles.group, style]}
    >
      {children}
    </View>
  );
}

/**
 * Pulsing placeholder block styled with the app theme palette.
 * Ported from blood-route-kit's `skeleton`.
 */
export function AppSkeleton({
  width,
  height,
  radius = 6,
  style,
  testID,
}: AppSkeletonProps) {
  const { colors } = useAppTheme();

  const opacity = useSharedValue(0.1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.18, { duration: 850, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      {...viewTestProps(testID)}
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.onSurface,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

/**
 * Renders `lines` pulsing text placeholder bars scaled by font scale.
 * Ported from blood-route-kit's `skeleton_text`.
 */
export function AppSkeletonText({
  lines = 2,
  style,
  testID,
}: AppSkeletonTextProps) {
  const { fontScale } = useWindowDimensions();

  return (
    <View {...viewTestProps(testID)} style={style}>
      {Array.from({ length: lines }, (_, index) => {
        const isLastShortLine = index > 0 && index + 1 === lines;
        return (
          <AppSkeleton
            key={index}
            height={12 * fontScale}
            width={isLastShortLine ? "60%" : undefined}
            style={{ marginVertical: 4.5 * fontScale }}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 12,
  },
});
