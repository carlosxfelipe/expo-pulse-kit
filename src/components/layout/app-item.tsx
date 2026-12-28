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
  return dark ? BloodDarkTheme.colors.onSurface : BloodLightTheme.colors.onSurface;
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
      <AppText
        variant="bodyLarge"
        color={ink}
        numberOfLines={1}
        style={styles.title}
      >
        {title}
      </AppText>
      {detail ? (
        <AppText
          variant="bodyMedium"
          color={withAlpha(ink, 0.6)}
          numberOfLines={1}
          style={styles.detail}
        >
          {detail}
        </AppText>
      ) : null}
    </>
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
        <AppIcon
          name="chevron-right"
          size={16}
          color={withAlpha(ink, 0.45)}
        />
      )}
    </Pressable>
  );
}

/**
 * Settings list row pairing a tappable text block with `AppSwitch`.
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
    <View
      style={[
        styles.row,
        { paddingHorizontal, paddingVertical },
        disabled && styles.disabled,
        style,
      ]}
    >
      <Pressable
        onPress={() => onValueChange(!value)}
        disabled={disabled}
        {...testProps(testID, resolvedLabel)}
        style={({ pressed }) => [
          styles.labelWrap,
          pressed && !disabled && styles.pressedLabel,
        ]}
      >
        <ItemTexts title={title} detail={detail} ink={ink} />
      </Pressable>
      <AppSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        testID={switchTestID}
        accessibilityLabel={resolvedLabel}
      />
    </View>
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
    flex: 1,
    gap: 2,
  },
  labelWrap: {
    flex: 1,
    paddingVertical: 4,
    gap: 2,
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
