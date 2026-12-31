import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, AppText } from "@/components/display";
import { AppBottomSheet } from "@/components/layout/app-bottom-sheet";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";

export interface AppSelectProps {
  label?: string;
  value: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface AppSelectSheetProps {
  visible: boolean;
  title: string;
  options: readonly string[];
  value: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
  tint?: string;
  testID?: string;
  closeButtonTestID?: string;
}

/**
 * Interactive picker trigger showing `value` (or `hint` when empty) and
 * opening an `AppSelectSheet`. Ported from blood-route-kit's `select`.
 */
export function AppSelect({
  label,
  value,
  hint = "Select an option",
  error,
  disabled = false,
  onPress,
  style,
  testID,
}: AppSelectProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const shown = value.length > 0 ? value : hint;
  const hasError = Boolean(error && error.length > 0);
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (disabled ? "not-allowed" : "pointer") : undefined;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={hasError ? error : undefined}
      {...testProps(testID, label ? `${label}, ${shown}` : shown)}
      style={({ pressed }) => [
        styles.wrapper,
        webCursor ? { cursor: webCursor } : undefined,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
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
      <View
        style={[
          styles.box,
          {
            backgroundColor: colors.surfaceContainerLow,
            borderWidth: hasError && !disabled ? 1.5 : 1,
            borderColor:
              hasError && !disabled ? colors.error : withAlpha(ink, 0.18),
          },
        ]}
      >
        <AppText
          variant="bodyLarge"
          color={value.length === 0 ? muted : ink}
          style={styles.value}
        >
          {shown}
        </AppText>
        <AppIcon name="chevron-down" size={20} color={muted} />
      </View>
      {hasError && error ? <AppInputError text={error} /> : null}
    </Pressable>
  );
}

/**
 * Bottom sheet presenting selectable `options` for an `AppSelect` trigger.
 * Ported from blood-route-kit's `select_sheet`.
 */
export function AppSelectSheet({
  visible,
  title,
  options,
  value,
  onSelect,
  onClose,
  tint,
  testID,
  closeButtonTestID,
}: AppSelectSheetProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const accent = tint ?? colors.primary;
  const line = withAlpha(ink, 0.1);

  return (
    <AppBottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      half
      grabber
      testID={testID}
      closeButtonTestID={closeButtonTestID}
    >
      <View
        accessibilityRole="radiogroup"
        {...viewTestProps(testID ? `${testID}_options` : undefined)}
      >
        {options.map((option, index) => {
          const selected = value === index;
          const webCursor: ViewStyle["cursor"] =
            Platform.OS === "web" ? "pointer" : undefined;

          return (
            <Pressable
              key={`${index}_${option}`}
              onPress={() => onSelect(index)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              {...testProps(
                testID ? `${testID}_option_${index}` : undefined,
                option,
              )}
              style={({ pressed }) => [
                styles.optionRow,
                webCursor ? { cursor: webCursor } : undefined,
                {
                  borderBottomWidth: index + 1 < options.length ? 1 : 0,
                  borderBottomColor: line,
                },
                pressed && styles.optionPressed,
              ]}
            >
              <AppText
                variant="bodyLarge"
                weight={selected ? "semiBold" : "regular"}
                color={ink}
                style={styles.optionTitle}
              >
                {option}
              </AppText>
              {selected ? (
                <AppIcon name="check" size={22} color={accent} />
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </AppBottomSheet>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 48,
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 14,
  },
  value: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 48,
    paddingVertical: 12,
  },
  optionPressed: {
    opacity: 0.6,
  },
  optionTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
});
