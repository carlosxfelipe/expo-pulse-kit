import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from "react-native";

import { AppIcon, type AppIconName } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

export interface AppIconButtonProps {
  name: AppIconName;
  accessibilityLabel: string;
  onPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  size?: number;
  color?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Accessible 48x48 circular button displaying only an icon.
 * Ported from blood-route-kit's `icon_button`.
 */
export function AppIconButton({
  name,
  accessibilityLabel,
  onPress,
  onPressIn,
  onPressOut,
  size = 24,
  color,
  disabled = false,
  style,
  testID,
}: AppIconButtonProps) {
  const { colors } = useAppTheme();
  const iconColor = color ?? colors.onSurface;
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (disabled ? "not-allowed" : "pointer") : undefined;

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      onPressIn={disabled ? undefined : onPressIn}
      onPressOut={disabled ? undefined : onPressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      {...testProps(testID, accessibilityLabel)}
      style={({ pressed }) => [
        styles.button,
        webCursor ? { cursor: webCursor } : undefined,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <AppIcon name={name} size={size} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.6,
  },
});
