import type { ReactNode } from "react";
import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, type AppIconName, AppText } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import { BloodDarkTheme, BloodLightTheme, useAppTheme } from "@/theme";

export interface AppChipsProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export interface AppChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: AppIconName;
  disabled?: boolean;
  tint?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Wrapping row container for `AppChip` items that compensates for 48pt touch padding.
 * Ported from blood-route-kit's `chips`.
 */
export function AppChips({ children, style }: AppChipsProps) {
  return <View style={[styles.row, style]}>{children}</View>;
}

/**
 * Selectable filter or choice pill with a 48pt touch target, optional leading icon,
 * and app theme colors. Ported from blood-route-kit's `chip`.
 */
export function AppChip({
  label,
  selected = false,
  onPress,
  icon,
  disabled = false,
  tint,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppChipProps) {
  const theme = useAppTheme();
  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  const activeTint = tint ?? colors.primary;
  const bg = selected ? activeTint : colors.surfaceContainerHigh;
  const fg = selected ? colors.onPrimary : colors.onSurface;
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (disabled ? "not-allowed" : "pointer") : undefined;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      {...testProps(testID, accessibilityLabel ?? label)}
      style={({ pressed }) => [
        styles.touchTarget,
        webCursor ? { cursor: webCursor } : undefined,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={[styles.pill, { backgroundColor: bg }]}>
        {icon ? <AppIcon name={icon} size={15} color={fg} /> : null}
        <AppText
          variant="labelLarge"
          weight="medium"
          color={fg}
          numberOfLines={1}
          style={styles.label}
        >
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    rowGap: 0,
    marginVertical: -6,
  },
  touchTarget: {
    justifyContent: "center",
    minHeight: 48,
    paddingVertical: 6,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },
  label: {
    fontSize: 15,
    lineHeight: 20,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
});
