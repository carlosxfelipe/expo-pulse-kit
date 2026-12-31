import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from "react-native";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";

export interface AppRadioOption {
  title: string;
  detail?: string;
  disabled?: boolean;
}

export interface AppRadioGroupProps {
  label?: string;
  options: readonly AppRadioOption[];
  value: number | null;
  onChange: (index: number) => void;
  tint?: string;
  error?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Accessible single-choice radio group where `value` is the 0-based selected
 * index or `null`. Ported from blood-route-kit's `radio`.
 */
export function AppRadioGroup({
  label,
  options,
  value,
  onChange,
  tint,
  error,
  disabled = false,
  style,
  testID,
}: AppRadioGroupProps) {
  const { colors } = useAppTheme();
  const { fontScale } = useWindowDimensions();

  const accent = tint ?? colors.primary;
  const hasError = Boolean(error && error.length > 0);
  const ringTop = Math.max(0, 12 * (fontScale - 1));

  return (
    <View
      accessibilityRole="radiogroup"
      {...viewTestProps(testID)}
      style={[disabled && styles.groupDisabled, style]}
    >
      {label ? (
        <AppText
          variant="labelLarge"
          weight="medium"
          color={colors.onSurface}
          style={styles.groupLabel}
        >
          {label}
        </AppText>
      ) : null}
      {hasError && error ? <AppInputError text={error} /> : null}
      {options.map((option, index) => {
        const selected = value === index;
        const rowDisabled = disabled || Boolean(option.disabled);
        const webCursor: ViewStyle["cursor"] =
          Platform.OS === "web"
            ? rowDisabled
              ? "not-allowed"
              : "pointer"
            : undefined;
        const ringColor =
          !rowDisabled && !selected && hasError
            ? colors.error
            : selected
              ? accent
              : withAlpha(colors.onSurface, 0.5);
        const accessibleName = option.detail
          ? `${option.title}, ${option.detail}`
          : option.title;

        return (
          <Pressable
            key={`${index}_${option.title}`}
            onPress={() => onChange(index)}
            disabled={rowDisabled}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, disabled: rowDisabled }}
            accessibilityLiveRegion={
              selected && Platform.OS === "android" ? "polite" : undefined
            }
            {...testProps(
              testID ? `${testID}_${index}` : undefined,
              accessibleName,
            )}
            style={({ pressed }) => [
              styles.optionRow,
              webCursor ? { cursor: webCursor } : undefined,
              option.disabled && !disabled && styles.optionDisabled,
              pressed && !rowDisabled && styles.pressed,
            ]}
          >
            <View
              style={[
                styles.ring,
                { marginTop: ringTop, borderColor: ringColor },
              ]}
            >
              {selected ? (
                <View style={[styles.dot, { backgroundColor: accent }]} />
              ) : null}
            </View>
            <View style={styles.texts}>
              <AppText
                variant="bodyLarge"
                color={colors.onSurface}
                style={styles.optionTitle}
              >
                {option.title}
              </AppText>
              {option.detail ? (
                <AppText
                  variant="bodyMedium"
                  color={withAlpha(colors.onSurface, 0.6)}
                  style={styles.optionDetail}
                >
                  {option.detail}
                </AppText>
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  groupDisabled: {
    opacity: 0.5,
  },
  groupLabel: {
    fontSize: 14,
    lineHeight: 20,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    minHeight: 48,
    paddingVertical: 12,
  },
  optionDisabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.6,
  },
  ring: {
    width: 24,
    height: 24,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  optionDetail: {
    fontSize: 14,
    lineHeight: 20,
  },
});
