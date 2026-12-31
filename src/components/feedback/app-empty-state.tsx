import type { ReactNode } from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { AppIcon, type AppIconName, AppText } from "@/components/display";
import { viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

export interface AppEmptyStateProps {
  icon: AppIconName;
  title: string;
  text?: string;
  iconColor?: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Centered empty-state feedback view with primary-tinted icon circle,
 * heading, optional message, and action `children`.
 * Ported from blood-route-kit's `empty_state`.
 */
export function AppEmptyState({
  icon,
  title,
  text,
  iconColor,
  children,
  style,
  testID,
}: AppEmptyStateProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const soft = withAlpha(ink, 0.6);
  const accent = iconColor ?? colors.accent;

  return (
    <View {...viewTestProps(testID)} style={[styles.container, style]}>
      <View
        style={[
          styles.circle,
          { backgroundColor: colors.surfaceContainerHigh },
        ]}
      >
        <AppIcon name={icon} size={30} color={accent} />
      </View>

      <View style={styles.words}>
        <AppText
          variant="titleMedium"
          weight="semiBold"
          color={ink}
          accessibilityRole="header"
          style={styles.title}
        >
          {title}
        </AppText>
        {text ? (
          <AppText variant="bodyMedium" color={soft} style={styles.text}>
            {text}
          </AppText>
        ) : null}
      </View>

      {children ? <View style={styles.action}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  words: {
    alignItems: "center",
    gap: 6,
  },
  title: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  action: {
    alignSelf: "stretch",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
});
