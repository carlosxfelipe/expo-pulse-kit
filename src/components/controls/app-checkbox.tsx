import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, AppText } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";

/** Tri-state checkbox value; `"part"` represents an indeterminate selection. */
export type AppCheckState = "off" | "on" | "part";

export interface AppCheckboxProps {
  label: string;
  checked?: boolean;
  check?: AppCheckState;
  onChange: (checked: boolean) => void;
  tint?: string;
  error?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Accessible checkbox row supporting boolean and tri-state (`"part"`),
 * error messages, and 48pt touch target. Ported from blood-route-kit's `checkbox`.
 */
export function AppCheckbox({
  label,
  checked = false,
  check,
  onChange,
  tint,
  error,
  disabled = false,
  style,
  testID,
  accessibilityLabel,
}: AppCheckboxProps) {
  const { colors } = useAppTheme();
  const { fontScale } = useWindowDimensions();

  const state: AppCheckState = check ?? (checked ? "on" : "off");
  const full = state !== "off";
  const accent = tint ?? colors.primary;
  const hasError = Boolean(error && error.length > 0);
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (disabled ? "not-allowed" : "pointer") : undefined;

  const boxBorderColor =
    hasError && !disabled
      ? colors.error
      : full
        ? accent
        : withAlpha(colors.onSurface, 0.5);

  return (
    <Pressable
      onPress={() => onChange(state !== "on")}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{
        checked: state === "part" ? "mixed" : state === "on",
        disabled,
      }}
      accessibilityLiveRegion={Platform.OS === "android" ? "polite" : undefined}
      accessibilityHint={hasError ? error : undefined}
      {...testProps(testID, accessibilityLabel ?? label)}
      style={({ pressed }) => [
        styles.row,
        webCursor ? { cursor: webCursor } : undefined,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View
        style={[
          styles.box,
          {
            marginTop: Math.max(0, 12 * (fontScale - 1)),
            borderColor: boxBorderColor,
            backgroundColor: full ? accent : "transparent",
          },
        ]}
      >
        {full ? (
          <AppIcon
            name={state === "part" ? "minus" : "check"}
            size={14}
            color={colors.onPrimary}
          />
        ) : null}
      </View>
      {hasError && error ? (
        <View style={styles.texts}>
          <AppText
            variant="bodyLarge"
            color={colors.onSurface}
            style={styles.label}
          >
            {label}
          </AppText>
          <AppInputError text={error} />
        </View>
      ) : (
        <AppText
          variant="bodyLarge"
          color={colors.onSurface}
          style={[styles.label, styles.labelFlex]}
        >
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    minHeight: 48,
    paddingVertical: 12,
  },
  box: {
    width: 24,
    height: 24,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    borderWidth: 2,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 16,
    lineHeight: 22,
  },
  labelFlex: {
    flex: 1,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.6,
  },
});
