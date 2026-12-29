import type { ReactNode } from "react";
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppSwitch } from "@/components/controls";
import { AppIcon, AppText } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import {
  BloodDarkTheme,
  BloodLightTheme,
  useAppTheme,
  withAlpha,
} from "@/theme";

export interface AppItemProps {
  title: string;
  detail?: string;
  onPress?: () => void;
  paddingHorizontal?: number;
  paddingVertical?: number;
  disabled?: boolean;
  dark?: boolean;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export interface AppItemValueProps {
  title: string;
  value: string;
  onPress?: () => void;
  paddingHorizontal?: number;
  paddingVertical?: number;
  disabled?: boolean;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export interface AppItemTextProps {
  title: string;
  value: string;
  paddingHorizontal?: number;
  paddingVertical?: number;
  disabled?: boolean;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export interface AppItemSwitchProps {
  title: string;
  detail?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  paddingHorizontal?: number;
  paddingVertical?: number;
  disabled?: boolean;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  switchTestID?: string;
  accessibilityLabel?: string;
}

function useResolvedItemInk(dark?: boolean): string {
  const theme = useAppTheme();
  if (dark === undefined) {
    return theme.colors.onSurface;
  }
  return dark
    ? BloodDarkTheme.colors.onSurface
    : BloodLightTheme.colors.onSurface;
}

function ItemTexts({
  title,
  detail,
  ink,
}: {
  title: string;
  detail?: string;
  ink: string;
}) {
  return (
    <>
      <AppText variant="bodyLarge" color={ink} style={styles.title}>
        {title}
      </AppText>
      {detail ? (
        <AppText
          variant="bodyMedium"
          color={withAlpha(ink, 0.6)}
          style={styles.detail}
        >
          {detail}
        </AppText>
      ) : null}
    </>
  );
}

function ItemEnd({ value, ink }: { value: string; ink: string }) {
  return (
    <View style={styles.end}>
      <AppText
        variant="bodyLarge"
        color={withAlpha(ink, 0.6)}
        style={styles.endValue}
      >
        {value}
      </AppText>
    </View>
  );
}

/**
 * Interactive list row with title, optional detail text, and right chevron icon.
 * Ported from blood-route-kit's `item`.
 */
export function AppItem({
  title,
  detail,
  onPress,
  paddingHorizontal = 16,
  paddingVertical = 12,
  disabled = false,
  dark,
  right,
  style,
  testID,
  accessibilityLabel,
}: AppItemProps) {
  const ink = useResolvedItemInk(dark);
  const label = accessibilityLabel ?? (detail ? `${title}, ${detail}` : title);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      {...testProps(testID, label)}
      style={({ pressed }) => [
        styles.row,
        { paddingHorizontal, paddingVertical },
        disabled && styles.disabled,
        pressed && !disabled && styles.pressedItem,
        style,
      ]}
    >
      <View style={styles.texts}>
        <ItemTexts title={title} detail={detail} ink={ink} />
      </View>
      {right !== undefined ? (
        right
      ) : (
        <AppIcon name="chevron-right" size={16} color={withAlpha(ink, 0.45)} />
      )}
    </Pressable>
  );
}

/**
 * Interactive list row displaying a trailing `value` and right chevron icon.
 * Ported from blood-route-kit's `item_value`.
 */
export function AppItemValue({
  title,
  value,
  onPress,
  paddingHorizontal = 16,
  paddingVertical = 12,
  disabled = false,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppItemValueProps) {
  const ink = useResolvedItemInk(dark);
  const label = accessibilityLabel ?? `${title}, ${value}`;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      {...testProps(testID, label)}
      style={({ pressed }) => [
        styles.row,
        { paddingHorizontal, paddingVertical },
        disabled && styles.disabled,
        pressed && !disabled && styles.pressedItem,
        style,
      ]}
    >
      <View style={styles.texts}>
        <ItemTexts title={title} ink={ink} />
      </View>
      <ItemEnd value={value} ink={ink} />
      <AppIcon name="chevron-right" size={16} color={withAlpha(ink, 0.45)} />
    </Pressable>
  );
}

/**
 * Read-only list row displaying a title and trailing `value` without chevron or press action.
 * Ported from blood-route-kit's `item_text`.
 */
export function AppItemText({
  title,
  value,
  paddingHorizontal = 16,
  paddingVertical = 12,
  disabled = false,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppItemTextProps) {
  const ink = useResolvedItemInk(dark);
  const label = accessibilityLabel ?? `${title}, ${value}`;

  return (
    <View
      accessible
      {...testProps(testID, label)}
      style={[
        styles.row,
        { paddingHorizontal, paddingVertical },
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.texts}>
        <ItemTexts title={title} ink={ink} />
      </View>
      <ItemEnd value={value} ink={ink} />
    </View>
  );
}

/**
 * Settings list row exposed as a single accessible switch control.
 * Ported from blood-route-kit's `item_switch`.
 */
export function AppItemSwitch({
  title,
  detail,
  value,
  onValueChange,
  paddingHorizontal = 16,
  paddingVertical = 12,
  disabled = false,
  dark,
  style,
  testID,
  switchTestID,
  accessibilityLabel,
}: AppItemSwitchProps) {
  const ink = useResolvedItemInk(dark);
  const resolvedLabel = accessibilityLabel ?? title;

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      accessibilityHint={detail}
      {...testProps(testID, resolvedLabel)}
      style={({ pressed }) => [
        styles.row,
        { paddingHorizontal, paddingVertical },
        disabled && styles.disabled,
        pressed && !disabled && styles.pressedLabel,
        style,
      ]}
    >
      <View style={styles.labelWrap}>
        <ItemTexts title={title} detail={detail} ink={ink} />
      </View>
      {/* Hide the inner switch from screen readers and pointer events so the row acts as one switch without double-firing. */}
      <View
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={styles.control}
      >
        <AppSwitch
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          testID={switchTestID}
          accessibilityLabel={resolvedLabel}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 48,
  },
  texts: {
    flex: 3,
    gap: 2,
  },
  end: {
    flex: 2,
    alignItems: "flex-end",
  },
  endValue: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: "right",
  },
  labelWrap: {
    flex: 3,
    paddingVertical: 4,
    gap: 2,
  },
  control: {
    flexShrink: 0,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
  },
  detail: {
    fontSize: 14,
    lineHeight: 20,
  },
  disabled: {
    opacity: 0.5,
  },
  pressedItem: {
    opacity: 0.6,
  },
  pressedLabel: {
    opacity: 0.7,
  },
});
