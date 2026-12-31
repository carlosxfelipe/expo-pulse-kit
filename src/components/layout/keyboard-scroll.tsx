import {
  type ComponentRef,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  type GestureResponderEvent,
  Keyboard,
  KeyboardAvoidingView,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Platform,
  ScrollView,
  type ScrollViewProps,
  type StyleProp,
  StyleSheet,
  type TargetedEvent,
  TextInput,
  type ViewStyle,
} from "react-native";

const KEYBOARD_BOTTOM_CLEARANCE = 36;
const KEYBOARD_TOP_CLEARANCE = 16;

/**
 * Tracks a ScrollView's vertical scroll offset and automatically scrolls any
 * focused descendant TextInput into view above the software keyboard.
 */
export function useKeyboardAutoScroll(
  externalOnScroll?: ScrollViewProps["onScroll"],
) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrollOffsetRef = useRef(0);
  const keyboardTopRef = useRef<number | null>(null);
  const focusedTargetRef = useRef<unknown>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleScrollIntoView = useCallback((delayMs: number) => {
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    scrollTimerRef.current = setTimeout(() => {
      scrollTimerRef.current = null;

      const keyboardTop = keyboardTopRef.current;
      const scrollNode = scrollRef.current;
      if (keyboardTop == null || !scrollNode) {
        return;
      }

      const focused = TextInput.State.currentlyFocusedInput();
      if (!focused?.measureInWindow || focused !== focusedTargetRef.current) {
        return;
      }

      scrollNode.measureInWindow((_sx, scrollTop) => {
        focused.measureInWindow((_ix, inputY, _iw, inputHeight) => {
          if (inputHeight <= 0) return;

          const bottomOverlap =
            inputY + inputHeight + KEYBOARD_BOTTOM_CLEARANCE - keyboardTop;
          const topOverlap = scrollTop + KEYBOARD_TOP_CLEARANCE - inputY;

          if (bottomOverlap > 0) {
            scrollNode.scrollTo({
              y: Math.max(0, scrollOffsetRef.current + bottomOverlap),
              animated: true,
            });
          } else if (topOverlap > 0) {
            scrollNode.scrollTo({
              y: Math.max(0, scrollOffsetRef.current - topOverlap),
              animated: true,
            });
          }
        });
      });
    }, delayMs);
  }, []);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      keyboardTopRef.current = event.endCoordinates.screenY;
      scheduleScrollIntoView(Platform.OS === "ios" ? 50 : 80);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      keyboardTopRef.current = null;
    });

    return () => {
      showSub.remove();
      hideSub.remove();
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, [scheduleScrollIntoView]);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollOffsetRef.current = event.nativeEvent.contentOffset.y;
      externalOnScroll?.(event);
    },
    [externalOnScroll],
  );

  const onFocusCapture = useCallback(
    (event: NativeSyntheticEvent<TargetedEvent>) => {
      focusedTargetRef.current = event.target;
      if (keyboardTopRef.current != null) {
        scheduleScrollIntoView(60);
      }
    },
    [scheduleScrollIntoView],
  );

  return {
    scrollRef,
    scrollViewProps: {
      onScroll,
      scrollEventThrottle: 16 as const,
      onFocusCapture,
    },
  };
}

const ScrollLockContext = createContext<((locked: boolean) => void) | null>(
  null,
);

/**
 * Returns a callback to temporarily lock/unlock scrolling on the nearest
 * ancestor `KeyboardAvoidingScrollView` (e.g., during vertical drag gestures).
 */
export function useScrollLock() {
  return useContext(ScrollLockContext);
}

export interface KeyboardAvoidingScrollViewProps extends ScrollViewProps {
  containerStyle?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
}

/**
 * KeyboardAvoidingView + ScrollView configured for edge-to-edge Android and iOS,
 * automatically scrolling focused inputs clear of the software keyboard.
 */
export function KeyboardAvoidingScrollView({
  containerStyle,
  keyboardVerticalOffset,
  keyboardShouldPersistTaps = "handled",
  onScroll,
  onTouchStart,
  onTouchEnd,
  scrollEnabled = true,
  children,
  ...rest
}: KeyboardAvoidingScrollViewProps) {
  const { scrollRef, scrollViewProps } = useKeyboardAutoScroll(onScroll);
  const [scrollLocked, setScrollLocked] = useState(false);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    target: unknown;
  } | null>(null);
  const blurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = useCallback(
    (event: GestureResponderEvent) => {
      if (Platform.OS !== "web") {
        touchStartRef.current = {
          x: event.nativeEvent.pageX,
          y: event.nativeEvent.pageY,
          target: event.target,
        };
      }
      onTouchStart?.(event);
    },
    [onTouchStart],
  );

  const handleTouchEnd = useCallback(
    (event: GestureResponderEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      onTouchEnd?.(event);

      if (Platform.OS === "web" || !start) return;
      const dx = Math.abs(event.nativeEvent.pageX - start.x);
      const dy = Math.abs(event.nativeEvent.pageY - start.y);
      if (dx >= 10 || dy >= 10) return;

      const focused = TextInput.State.currentlyFocusedInput();
      if (!focused || start.target === focused || event.target === focused) {
        return;
      }

      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
      }
      blurTimerRef.current = setTimeout(() => {
        blurTimerRef.current = null;
        if (TextInput.State.currentlyFocusedInput() === focused) {
          TextInput.State.blurTextInput(focused);
        }
      }, 0);
    },
    [onTouchEnd],
  );

  return (
    <ScrollLockContext.Provider value={setScrollLocked}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "web" ? undefined : "padding"}
        keyboardVerticalOffset={keyboardVerticalOffset}
        style={[styles.flex, containerStyle]}
      >
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          {...rest}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          scrollEnabled={scrollEnabled && !scrollLocked}
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScrollLockContext.Provider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
