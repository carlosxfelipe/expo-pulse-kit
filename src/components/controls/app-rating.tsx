import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";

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
  const accent = tint ?? colors.accent;
  const hasError = Boolean(error && error.length > 0);
  const total = Math.max(maxStars, 1);

  return (
    <View
      {...viewTestProps(testID)}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      {label ? (
        <AppText variant="labelLarge" weight="medium" color={ink} style={styles.label}>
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
              <AppIcon name="star" size={28} color={color} />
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
