import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type LayoutChangeEvent,
  PanResponder,
  Pressable,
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

import { viewTestProps } from "@/constants/test-ids";
import { withAlpha } from "@/theme";

import {
  SheetHeader,
  SheetScrollBody,
  useResolvedSheetPalette,
} from "./sheet-content";
import { SheetPortal } from "./sheet-portal.web";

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
 * Web bottom sheet overlay portaled into `#app` (`WebPhoneFrame`) with dimmed
 * backdrop, border, optional grabber, drag-to-expand/dismiss, and scrollable body.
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
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const { resolvedDark, colors, ink, panelBg, pillBg } =
    useResolvedSheetPalette(dark);

  const scrimBg = withAlpha(colors.scrim, resolvedDark ? 0.45 : 0.24);
  const panelBorderColor = withAlpha(ink, 0.14);
  const grabberColor = withAlpha(ink, 0.22);

  const [isMounted, setIsMounted] = useState(visible);
  const [containerHeight, setContainerHeight] = useState(windowHeight);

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

            <SheetHeader
              title={title}
              closeLabel={closeLabel}
              ink={ink}
              pillBg={pillBg}
              paddingTop={grabber ? 14 : 24}
              onClose={onClose}
              closeButtonTestID={closeButtonTestID}
            />
          </View>

          <SheetScrollBody bottomExtraPadding={BOTTOM_OVERDRAW}>
            {children}
          </SheetScrollBody>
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
    cursor: "grab" as ViewStyle["cursor"],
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
});
