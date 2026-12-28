import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Keyboard,
  type LayoutChangeEvent,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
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

import { AppIcon, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import {
  BloodDarkTheme,
  BloodLightTheme,
  useAppTheme,
  withAlpha,
} from "@/theme";

import { SheetPortal } from "./sheet-portal";

const SNAPPY = { stiffness: 420, damping: 32, mass: 1 } as const;
const CLOSE_DURATION_MS = 200;
const DISMISS_DISTANCE = 90;
const DISMISS_VELOCITY = 0.65;

export interface AppBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  half?: boolean;
  grabber?: boolean;
  closeLabel?: string;
  dark?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  closeButtonTestID?: string;
}

/**
 * Cross-platform bottom sheet ported from blood-route-kit's `bottom_sheet`:
 * dimmed backdrop scrim, top border, optional grabber handle, header with
 * circular close button, and scrollable body.
 */
export function AppBottomSheet({
  visible,
  onClose,
  title,
  half = true,
  grabber = true,
  closeLabel = "Close",
  dark,
  children,
  style,
  testID,
  closeButtonTestID,
}: AppBottomSheetProps) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();

  const resolvedDark = dark ?? theme.isDark;
  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  const ink = colors.onSurface;
  const panelBg = colors.surfaceContainerLow;
  const pillBg = colors.surfaceContainerHigh;
  const scrimBg = withAlpha(colors.scrim, resolvedDark ? 0.45 : 0.24);
  const panelBorderColor = withAlpha(ink, 0.14);
  const grabberColor = withAlpha(ink, 0.22);

  const [isMounted, setIsMounted] = useState(visible);
  const [containerHeight, setContainerHeight] = useState(windowHeight);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  if (visible && !isMounted) {
    setIsMounted(true);
  }

  const visibleRef = useRef(visible);
  visibleRef.current = visible;

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const progress = useSharedValue(visible ? 1 : 0);
  const dragY = useSharedValue(0);

  const sheetTop = half ? containerHeight * 0.5 : insets.top + 8;
  const panelMaxTravel = Math.max(containerHeight - sheetTop, 320);

  const finishClose = useCallback(() => {
    if (!visibleRef.current) {
      setIsMounted(false);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      dragY.value = 0;
      progress.value = withSpring(1, SNAPPY);
      return;
    }

    if (!isMounted) {
      return;
    }

    progress.value = withTiming(
      0,
      { duration: CLOSE_DURATION_MS },
      (finished) => {
        if (finished) {
          runOnJS(finishClose)();
        }
      },
    );
  }, [dragY, finishClose, isMounted, progress, visible]);

  useEffect(() => {
    if (Platform.OS === "web") {
      return;
    }

    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_event, gesture) =>
          Math.abs(gesture.dy) > 6 &&
          Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_event, gesture) => {
          dragY.value = gesture.dy < 0 ? gesture.dy * 0.18 : gesture.dy;
        },
        onPanResponderRelease: (_event, gesture) => {
          if (
            gesture.dy > DISMISS_DISTANCE ||
            gesture.vy > DISMISS_VELOCITY
          ) {
            onCloseRef.current();
            return;
          }
          dragY.value = withSpring(0, SNAPPY);
        },
        onPanResponderTerminate: () => {
          dragY.value = withSpring(0, SNAPPY);
        },
      }),
    [dragY],
  );

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const nextHeight = event.nativeEvent.layout.height;
    if (nextHeight > 0) {
      setContainerHeight(nextHeight);
    }
  }, []);

  const scrimAnimatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const panelAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: (1 - progress.value) * panelMaxTravel + dragY.value },
    ],
  }));

  const bottomPadding = Math.max(insets.bottom, keyboardHeight) + 20;

  return (
    <SheetPortal visible={isMounted} onRequestClose={onClose}>
      <View
        {...viewTestProps(testID)}
        onLayout={handleLayout}
        pointerEvents={visible ? "auto" : "none"}
        style={styles.overlay}
      >
        <Animated.View
          style={[
            styles.scrim,
            { backgroundColor: scrimBg },
            scrimAnimatedStyle,
          ]}
        >
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            style={styles.scrimPress}
          />
        </Animated.View>

        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.panel,
            {
              top: sheetTop,
              backgroundColor: panelBg,
              borderColor: panelBorderColor,
            },
            panelAnimatedStyle,
            style,
          ]}
        >
          <View {...panResponder.panHandlers}>
            {grabber ? (
              <View style={styles.grabberRow}>
                <View
                  style={[styles.grabber, { backgroundColor: grabberColor }]}
                />
              </View>
            ) : null}

            <View
              style={[
                styles.header,
                { paddingTop: grabber ? 14 : 24 },
              ]}
            >
              <AppText
                variant="titleLarge"
                weight="semiBold"
                color={ink}
                accessibilityRole="header"
                style={styles.title}
              >
                {title}
              </AppText>

              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                {...testProps(closeButtonTestID, closeLabel)}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.closeButtonPressed,
                ]}
              >
                <View
                  style={[styles.closePill, { backgroundColor: pillBg }]}
                >
                  <AppIcon name="close" size={18} color={ink} />
                </View>
              </Pressable>
            </View>
          </View>

          <ScrollView
            style={styles.scroll}
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: bottomPadding },
            ]}
          >
            {children}
          </ScrollView>
        </Animated.View>
      </View>
    </SheetPortal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 20,
  },
  scrim: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  scrimPress: {
    flex: 1,
  },
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
  },
  grabberRow: {
    alignItems: "center",
    paddingTop: 10,
  },
  grabber: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  title: {
    flex: 1,
    fontSize: 20,
    lineHeight: 26,
  },
  closeButton: {
    minWidth: 48,
    minHeight: 48,
    marginVertical: -6,
    marginRight: -6,
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonPressed: {
    opacity: 0.7,
  },
  closePill: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    gap: 16,
  },
});
