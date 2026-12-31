import { useMemo, useRef, useState } from "react";
import {
  PanResponder,
  Platform,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppIconButton } from "./app-icon-button";

const KNOB_SIZE = 28;
const BUTTON_WIDTH = 48;

export interface AppSliderProps {
  label: string;
  shown: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  decreaseLabel?: string;
  increaseLabel?: string;
  disabled?: boolean;
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(Math.max(value, low), high);
}

function nearestStep(
  raw: number,
  low: number,
  high: number,
  step: number,
): number {
  const safeStep = Math.max(step, 1);
  const steps = Math.round((raw - low) / safeStep);
  return clamp(low + steps * safeStep, low, Math.max(low, high));
}

/**
 * Accessible draggable slider with `-` / `+` step buttons, tabular value
 * readout, and theme colors. Ported from blood-route-kit's `slider`.
 */
export function AppSlider({
  label,
  shown,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 5,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  disabled = false,
  tint,
  style,
  testID,
}: AppSliderProps) {
  const { colors } = useAppTheme();
  const [totalWidth, setTotalWidth] = useState(280);

  const ink = colors.onSurface;
  const accent = tint ?? colors.primary;
  const textColor = disabled ? withAlpha(ink, 0.55) : ink;
  const fillColor = disabled ? withAlpha(ink, 0.35) : accent;

  const safeStep = Math.max(step, 1);
  const safeHigh = Math.max(min, max);
  const room = Math.max(totalWidth - 2 * BUTTON_WIDTH - KNOB_SIZE, 1);
  const share =
    safeHigh <= min
      ? 0
      : (clamp(value, min, safeHigh) - min) / (safeHigh - min);
  const knobLeft = share * room;

  const stateRef = useRef({
    value,
    min,
    safeHigh,
    safeStep,
    room,
    disabled,
    onChange,
  });
  stateRef.current = {
    value,
    min,
    safeHigh,
    safeStep,
    room,
    disabled,
    onChange,
  };
  const dragStartValueRef = useRef(value);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !stateRef.current.disabled,
        onMoveShouldSetPanResponder: () => !stateRef.current.disabled,
        onPanResponderGrant: () => {
          dragStartValueRef.current = stateRef.current.value;
        },
        onPanResponderMove: (_event, gesture) => {
          const cur = stateRef.current;
          if (cur.disabled) return;
          const far = clamp(
            dragStartValueRef.current +
              (gesture.dx / cur.room) * (cur.safeHigh - cur.min),
            cur.min,
            cur.safeHigh,
          );
          const next =
            far >= cur.safeHigh
              ? cur.safeHigh
              : nearestStep(far, cur.min, cur.safeHigh, cur.safeStep);
          if (next !== cur.value) {
            cur.onChange(next);
          }
        },
        onPanResponderTerminate: () => {
          const cur = stateRef.current;
          if (!cur.disabled && cur.value !== dragStartValueRef.current) {
            cur.onChange(dragStartValueRef.current);
          }
        },
      }),
    [],
  );

  return (
    <View
      {...viewTestProps(testID)}
      onLayout={(event) => {
        const w = event.nativeEvent.layout.width;
        if (w > 0 && Math.abs(w - totalWidth) > 0.5) {
          setTotalWidth(w);
        }
      }}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      <View style={styles.words}>
        <AppText
          variant="labelLarge"
          weight="medium"
          color={textColor}
          style={styles.label}
        >
          {label}
        </AppText>
        <AppText
          variant="labelLarge"
          weight="regular"
          color={textColor}
          accessibilityLiveRegion={
            Platform.OS === "android" ? "polite" : undefined
          }
          style={styles.valueText}
        >
          {shown}
        </AppText>
      </View>

      <View
        {...(Platform.OS === "web" ? ({ dir: "ltr" } as object) : undefined)}
        style={[
          styles.line,
          Platform.OS !== "web" ? ({ direction: "ltr" } as const) : undefined,
        ]}
      >
        <AppIconButton
          name="minus"
          size={20}
          color={textColor}
          accessibilityLabel={`${decreaseLabel}, ${label}, ${shown}`}
          disabled={disabled || value <= min}
          onPress={() => onChange(clamp(value - safeStep, min, safeHigh))}
          testID={testID ? `${testID}_less` : undefined}
        />

        <View
          {...panResponder.panHandlers}
          {...testProps(testID ? `${testID}_track` : undefined)}
          style={[
            styles.track,
            {
              width: room + KNOB_SIZE,
              cursor:
                Platform.OS === "web"
                  ? disabled
                    ? "not-allowed"
                    : "ew-resize"
                  : undefined,
            },
          ]}
        >
          <View
            style={[
              styles.rest,
              { backgroundColor: colors.surfaceContainerHigh },
            ]}
          />
          <View
            style={[
              styles.done,
              { width: knobLeft, backgroundColor: fillColor },
            ]}
          />
          <View
            style={[
              styles.knob,
              {
                backgroundColor: colors.surfaceContainerLow,
                transform: [{ translateX: knobLeft }],
              },
            ]}
          >
            <View style={[styles.knobCore, { backgroundColor: fillColor }]} />
          </View>
        </View>

        <AppIconButton
          name="plus"
          size={20}
          color={textColor}
          accessibilityLabel={`${increaseLabel}, ${label}, ${shown}`}
          disabled={disabled || value >= safeHigh}
          onPress={() => onChange(clamp(value + safeStep, min, safeHigh))}
          testID={testID ? `${testID}_more` : undefined}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  disabled: {
    opacity: 0.6,
  },
  words: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  label: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
  },
  valueText: {
    fontSize: 15,
    lineHeight: 21,
    fontVariant: ["tabular-nums"],
  },
  line: {
    flexDirection: "row",
    alignItems: "center",
  },
  track: {
    height: 48,
    justifyContent: "center",
    position: "relative",
  },
  rest: {
    height: 4,
    borderRadius: 2,
    marginHorizontal: KNOB_SIZE / 2,
  },
  done: {
    position: "absolute",
    left: KNOB_SIZE / 2,
    top: 21,
    height: 6,
    borderRadius: 3,
  },
  knob: {
    position: "absolute",
    left: 0,
    top: 10,
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  knobCore: {
    width: KNOB_SIZE - 6,
    height: KNOB_SIZE - 6,
    borderRadius: (KNOB_SIZE - 6) / 2,
  },
});
