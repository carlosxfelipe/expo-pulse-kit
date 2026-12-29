import { useEffect } from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { testProps } from "@/constants/test-ids";
import { BloodDarkTheme, BloodLightTheme, useAppTheme } from "@/theme";

const SMOOTH = { stiffness: 170, damping: 26, mass: 1 } as const;

export interface AppProgressBarProps {
  progress: number;
  label?: string;
  height?: number;
  tint?: string;
  trackColor?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

function clampProgress(value: number): number {
  if (!(value > 0)) return 0;
  if (value > 1) return 1;
  return value;
}

/**
 * Borderless capsule progress bar displaying completion ratio in `[0, 1]`
 * using the app theme palette. Ported from blood-route-kit's `progress_bar`.
 */
export function AppProgressBar({
  progress,
  label = "Progress",
  height = 8,
  tint,
  trackColor,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppProgressBarProps) {
  const theme = useAppTheme();
  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  const done = clampProgress(progress);
  const pct = Math.round(done * 100);
  const resolvedTint = tint ?? colors.primary;
  const resolvedTrack = trackColor ?? colors.surfaceContainerHigh;
  const radius = height / 2;

  const animatedProgress = useSharedValue(done);

  useEffect(() => {
    animatedProgress.value = withSpring(done, SMOOTH);
  }, [animatedProgress, done]);

  const fillStyle = useAnimatedStyle(() => {
    const clamped = Math.min(Math.max(animatedProgress.value, 0), 1);
    return {
      transform: [{ scale: clamped }],
    };
  });

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      {...testProps(testID, accessibilityLabel ?? `${label}, ${pct}%`)}
      style={[
        styles.track,
        {
          height,
          borderRadius: radius,
          backgroundColor: resolvedTrack,
        },
        style,
      ]}
    >
      {/* A 200%-wide square aligned to the end sits with its center at x = 0 so `scale` animates fill without relayout. */}
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: resolvedTint,
          },
          fillStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    overflow: "hidden",
  },
  fill: {
    width: "200%",
    aspectRatio: 1,
    flexShrink: 0,
  },
});
