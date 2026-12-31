import type { ReactNode } from "react";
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

export interface AppAccordionProps {
  title: string;
  open: boolean;
  onToggle: () => void;
  disabled?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Expandable section row that shows `children` while `open` is true.
 * Ported from blood-route-kit's `accordion`.
 */
export function AppAccordion({
  title,
  open,
  onToggle,
  disabled = false,
  children,
  style,
  testID,
}: AppAccordionProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (disabled ? "not-allowed" : "pointer") : undefined;

  return (
    <View
      {...viewTestProps(testID)}
      style={[disabled && styles.disabled, style]}
    >
      <Pressable
        onPress={onToggle}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled }}
        accessibilityLiveRegion={
          Platform.OS === "android" ? "polite" : undefined
        }
        {...testProps(testID ? `${testID}_head` : undefined, title)}
        style={({ pressed }) => [
          styles.head,
          webCursor ? { cursor: webCursor } : undefined,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <AppText
          variant="bodyLarge"
          weight="medium"
          color={ink}
          style={styles.title}
        >
          {title}
        </AppText>
        <AppIcon
          name={open ? "chevron-up" : "chevron-down"}
          size={20}
          color={withAlpha(ink, 0.6)}
        />
      </Pressable>

      {open && children ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 48,
    paddingVertical: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  title: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    gap: 12,
    paddingBottom: 16,
  },
});
