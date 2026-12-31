import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { testProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppIcon, type AppIconName, AppText } from "@/components/display";

export type AppButtonVariant = "filled" | "tonal" | "outlined" | "text";

function getWebCursor(blocked: boolean): ViewStyle["cursor"] {
  if (Platform.OS !== "web") return undefined;
  return blocked ? "not-allowed" : "pointer";
}

function getButtonOpacity({
  isDisabled,
  isPressed,
  isHovered,
  isTransparentVariant,
}: {
  isDisabled: boolean;
  isPressed: boolean;
  isHovered: boolean;
  isTransparentVariant: boolean;
}): number {
  if (isDisabled) return 0.5;
  if (isPressed) return 0.78;
  if (isHovered && !isTransparentVariant) return 0.9;
  return 1;
}

export interface AppButtonProps {
  label: string;
  onPress?: () => void;
  variant?: AppButtonVariant;
  leftIcon?: AppIconName;
  rightIcon?: AppIconName;
  isDisabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  flex?: number;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export function AppButton({
  label,
  onPress,
  variant = "filled",
  leftIcon,
  rightIcon,
  isDisabled = false,
  isLoading = false,
  fullWidth = false,
  flex,
  height = 48,
  borderRadius = 14,
  style,
  testID,
  accessibilityLabel,
}: AppButtonProps) {
  const { colors } = useAppTheme();
  const blocked = isDisabled || isLoading;
  const isTransparentVariant = variant === "outlined" || variant === "text";
  const transparentAccent = colors.accent;
  const outlinedBorder = withAlpha(colors.onSurface, 0.18);
  const webCursor = getWebCursor(blocked);

  const { backgroundColor, foregroundColor, borderColor } = (() => {
    if (isDisabled) {
      return {
        backgroundColor:
          variant === "filled" || variant === "tonal"
            ? colors.buttonDisabled
            : "transparent",
        foregroundColor: withAlpha(colors.onSurface, 0.55),
        borderColor: variant === "outlined" ? outlinedBorder : "transparent",
      };
    }

    switch (variant) {
      case "filled":
        return {
          backgroundColor: colors.primary,
          foregroundColor: colors.onPrimary,
          borderColor: "transparent",
        };
      case "tonal":
        return {
          backgroundColor: colors.secondaryContainer,
          foregroundColor: colors.onSecondaryContainer,
          borderColor: "transparent",
        };
      case "outlined":
        return {
          backgroundColor: "transparent",
          foregroundColor: transparentAccent,
          borderColor: outlinedBorder,
        };
      case "text":
        return {
          backgroundColor: "transparent",
          foregroundColor: transparentAccent,
          borderColor: "transparent",
        };
    }
  })();

  return (
    <Pressable
      onPress={blocked ? undefined : onPress}
      disabled={blocked}
      accessibilityRole="button"
      accessibilityState={{ disabled: blocked, busy: isLoading }}
      {...testProps(testID, accessibilityLabel ?? label)}
      style={(state) => {
        const hovered = Boolean((state as { hovered?: boolean }).hovered);
        const isHovered = hovered && !blocked;
        const isPressed = state.pressed && !blocked;

        return [
          styles.base,
          {
            flex,
            minHeight: height,
            borderRadius,
            backgroundColor:
              isHovered && isTransparentVariant
                ? colors.surfaceContainer
                : backgroundColor,
            borderColor,
            borderWidth: variant === "outlined" ? 1 : 0,
            alignSelf: fullWidth ? "stretch" : "flex-start",
            opacity: getButtonOpacity({
              isDisabled,
              isPressed,
              isHovered,
              isTransparentVariant,
            }),
            cursor: webCursor,
          },
          isPressed && styles.pressed,
          style,
        ];
      }}
    >
      <View style={styles.contentWrapper}>
        <View
          style={[
            styles.contentRow,
            isLoading ? styles.hiddenContent : undefined,
          ]}
        >
          {leftIcon ? (
            <AppIcon name={leftIcon} size={16} color={foregroundColor} />
          ) : null}
          <AppText
            variant="labelLarge"
            color={foregroundColor}
            numberOfLines={1}
          >
            {label}
          </AppText>
          {rightIcon ? (
            <AppIcon name={rightIcon} size={16} color={foregroundColor} />
          ) : null}
        </View>
        {isLoading ? (
          <View style={styles.loaderOverlay}>
            <ActivityIndicator size="small" color={foregroundColor} />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  contentWrapper: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  hiddenContent: {
    opacity: 0,
  },
  loaderOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});
