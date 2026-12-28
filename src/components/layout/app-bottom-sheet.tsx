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
const EXPAND_DISTANCE = 50;
const EXPAND_VELOCITY = 0.5;
const BOTTOM_OVERDRAW = 120;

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

  const maxTop = insets.top + 8;
  const halfTop = containerHeight * 0.5;
  const initialTop = half ? halfTop : maxTop;
  const panelMaxTravel = Math.max(containerHeight - maxTop, 320);

  const visibleRef = useRef(visible);
  visibleRef.current = visible;

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isExpandedRef = useRef(!half);
  const boundsRef = useRef({ half, halfTop, maxTop, containerHeight });
  boundsRef.current = { half, halfTop, maxTop, containerHeight };

  const progress = useSharedValue(visible ? 1 : 0);
  const currentTop = useSharedValue(initialTop);
  const dragY = useSharedValue(0);

  const finishClose = useCallback(() => {
    if (!visibleRef.current) {
      setIsMounted(false);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      isExpandedRef.current = !half;
      currentTop.value = half ? halfTop : maxTop;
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
  }, [
    currentTop,
    dragY,
    finishClose,
    half,
    halfTop,
    isMounted,
    maxTop,
    progress,
    visible,
  ]);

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
          const bounds = boundsRef.current;
          const rawTop = currentTop.value + gesture.dy;
          if (rawTop < bounds.maxTop) {
            dragY.value =
              bounds.maxTop -
              currentTop.value +
              (rawTop - bounds.maxTop) * 0.18;
          } else {
            dragY.value = gesture.dy;
          }
        },
        onPanResponderRelease: (_event, gesture) => {
          const bounds = boundsRef.current;

          if (
            bounds.half &&
            !isExpandedRef.current &&
            (gesture.dy < -EXPAND_DISTANCE || gesture.vy < -EXPAND_VELOCITY)
          ) {
            isExpandedRef.current = true;
            currentTop.value = currentTop.value + dragY.value;
            dragY.value = 0;
            currentTop.value = withSpring(bounds.maxTop, SNAPPY);
            return;
          }

          if (bounds.half && isExpandedRef.current) {
            if (
              gesture.dy > bounds.containerHeight * 0.45 ||
              gesture.vy > 1.1
            ) {
              onCloseRef.current();
              return;
            }
            if (gesture.dy > EXPAND_DISTANCE || gesture.vy > EXPAND_VELOCITY) {
              isExpandedRef.current = false;
              currentTop.value = currentTop.value + dragY.value;
              dragY.value = 0;
              currentTop.value = withSpring(bounds.halfTop, SNAPPY);
              return;
            }
            dragY.value = withSpring(0, SNAPPY);
            return;
          }

          if (gesture.dy > DISMISS_DISTANCE || gesture.vy > DISMISS_VELOCITY) {
            onCloseRef.current();
            return;
          }
          dragY.value = withSpring(0, SNAPPY);
        },
        onPanResponderTerminate: () => {
          dragY.value = withSpring(0, SNAPPY);
        },
      }),
    [currentTop, dragY],
  );

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const nextHeight = event.nativeEvent.layout.height;
      if (nextHeight > 0 && nextHeight !== containerHeight) {
        setContainerHeight(nextHeight);
        currentTop.value =
          isExpandedRef.current || !half ? maxTop : nextHeight * 0.5;
      }
    },
    [containerHeight, currentTop, half, maxTop],
  );

  const scrimAnimatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const panelAnimatedStyle = useAnimatedStyle(() => ({
    top: currentTop.value + dragY.value,
    transform: [{ translateY: (1 - progress.value) * panelMaxTravel }],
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
              backgroundColor: panelBg,
              borderColor: panelBorderColor,
            },
            panelAnimatedStyle,
            style,
          ]}
        >
          <View {...panResponder.panHandlers} style={styles.dragHandle}>
            {grabber ? (
              <View style={styles.grabberRow}>
                <View
                  style={[styles.grabber, { backgroundColor: grabberColor }]}
                />
              </View>
            ) : null}

            <View style={[styles.header, { paddingTop: grabber ? 14 : 24 }]}>
              <AppText
                variant="titleLarge"
                weight="semiBold"
                color={ink}
                selectable={false}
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
                <View style={[styles.closePill, { backgroundColor: pillBg }]}>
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
              { paddingBottom: bottomPadding + BOTTOM_OVERDRAW },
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
    bottom: -BOTTOM_OVERDRAW,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
  },
  dragHandle: {
    ...(Platform.OS === "web" ? { cursor: "grab" as ViewStyle["cursor"] } : {}),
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
