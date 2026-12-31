import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { Svg, Path } from "react-native-svg";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";

const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

export interface AppRatingProps {
  label?: string;
  value: number;
  onChange: (stars: number) => void;
  maxStars?: number;
  error?: string;
  disabled?: boolean;
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Accessible 1-to-N star rating selector exposing radiogroup semantics and
 * theme colors. Ported from blood-route-kit's `rating`.
 */
export function AppRating({
  label,
  value,
  onChange,
  maxStars = 5,
  error,
  disabled = false,
  tint,
  style,
  testID,
}: AppRatingProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.45);
  const accent = tint ?? colors.primary;
  const hasError = Boolean(error && error.length > 0);
  const total = Math.max(maxStars, 1);

  return (
    <View
      {...viewTestProps(testID)}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      {label ? (
        <AppText
          variant="labelLarge"
          weight="medium"
          color={ink}
          style={styles.label}
        >
          {label}
        </AppText>
      ) : null}
      {hasError && error ? <AppInputError text={error} /> : null}

      <View
        accessibilityRole="radiogroup"
        {...viewTestProps(testID ? `${testID}_stars` : undefined)}
        style={styles.starsRow}
      >
        {Array.from({ length: total }, (_, index) => {
          const n = index + 1;
          const full = n <= value;
          const selected = n === value;
          const color = disabled
            ? muted
            : full
              ? accent
              : hasError
                ? colors.error
                : muted;
          const webCursor: ViewStyle["cursor"] =
            Platform.OS === "web"
              ? disabled
                ? "not-allowed"
                : "pointer"
              : undefined;

          return (
            <Pressable
              key={n}
              onPress={() => onChange(n)}
              disabled={disabled}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected, disabled }}
              accessibilityLiveRegion={
                selected && Platform.OS === "android" ? "polite" : undefined
              }
              {...testProps(
                testID ? `${testID}_${n}` : undefined,
                `${n} of ${total} stars`,
              )}
              style={({ pressed }) => [
                styles.starButton,
                webCursor ? { cursor: webCursor } : undefined,
                pressed && !disabled && styles.pressed,
              ]}
            >
              <Svg width={28} height={28} viewBox="0 0 24 24">
                <Path
                  d={STAR_PATH}
                  fill={full ? color : "none"}
                  stroke={color}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 4,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
  },
  starsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -8,
  },
  starButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.6,
  },
});
