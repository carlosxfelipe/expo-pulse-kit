import { useCallback, useEffect, useRef, useState } from "react";
import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
  useWindowDimensions,
} from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import { BloodDarkTheme, BloodLightTheme, useAppTheme } from "@/theme";

const SNAPPY = { stiffness: 420, damping: 32, mass: 1 } as const;
const EXIT_DURATION_MS = 160;

export interface AppToastProps {
  message?: string | null;
  onDismiss: () => void;
  durationMs?: number;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Floating bottom toast overlay; empty/null `message` renders nothing.
 * Ported from blood-route-kit's `toast`.
 */
export function AppToast({
  message,
  onDismiss,
  durationMs,
  dark,
  style,
  testID,
}: AppToastProps) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  const activeText = message?.trim() ? message : "";
  const isVisible = activeText.length > 0;

  const [renderedText, setRenderedText] = useState(activeText);
  if (isVisible && renderedText !== activeText) {
    setRenderedText(activeText);
  }

  const [isMounted, setIsMounted] = useState(isVisible);
  if (isVisible && !isMounted) {
    setIsMounted(true);
  }

  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;

  const shown = useSharedValue(isVisible ? 1 : 0);

  const finishHide = useCallback(() => {
    if (!isVisibleRef.current) {
      setIsMounted(false);
      setRenderedText("");
    }
  }, []);

  useEffect(() => {
    if (isVisible) {
      shown.value = withSpring(1, SNAPPY);
      const waitMs = durationMs ?? 4000 + 50 * activeText.length;
      const timer = setTimeout(onDismiss, waitMs);
      return () => clearTimeout(timer);
    }

    if (!isMounted) {
      return;
    }

    shown.value = withTiming(0, { duration: EXIT_DURATION_MS }, (finished) => {
      if (finished) {
        runOnJS(finishHide)();
      }
    });
  }, [
    activeText,
    durationMs,
    finishHide,
    isMounted,
    isVisible,
    onDismiss,
    shown,
  ]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: shown.value,
    transform: [{ translateY: 16 * (1 - shown.value) }],
  }));

  if (!isMounted) {
    return null;
  }

  const maxWidth = Math.min(
    Math.max(windowWidth - insets.left - insets.right - 32, 200),
    480,
  );
  const bottomOffset = (Platform.OS === "ios" ? insets.bottom : 0) + 16;

  return (
    <Animated.View
      pointerEvents={isVisible ? "box-none" : "none"}
      style={[
        styles.wrapper,
        {
          bottom: bottomOffset,
          maxWidth,
        },
        animatedStyle,
      ]}
    >
      <Pressable
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityLiveRegion="polite"
        {...testProps(testID, renderedText)}
        style={({ pressed }) => [
          styles.toast,
          { backgroundColor: colors.onSurface },
          pressed && styles.pressed,
          style,
        ]}
      >
        <AppText
          variant="bodyMedium"
          weight="medium"
          color={colors.surface}
          style={styles.label}
        >
          {renderedText}
        </AppText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    alignSelf: "center",
    zIndex: 15,
  },
  toast: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    fontSize: 15,
    lineHeight: 21,
  },
});
