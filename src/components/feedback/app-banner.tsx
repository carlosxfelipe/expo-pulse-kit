import type { ReactNode } from "react";
import {
  type StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, type AppIconName, AppText } from "@/components/display";
import { viewTestProps } from "@/constants/test-ids";
import {
  BloodDarkTheme,
  BloodLightTheme,
  type Tone,
  toneFromColors,
  useAppTheme,
} from "@/theme";

const BANNER_ICONS: Record<Tone, AppIconName> = {
  neutral: "info",
  success: "circle-check",
  warning: "triangle-alert",
  danger: "circle-alert",
};

export interface AppBannerProps {
  title: string;
  text?: string;
  kind?: Tone;
  icon?: AppIconName;
  dark?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Persistent inline status message with a semantic icon and optional action `children`.
 * Ported from blood-route-kit's `banner`.
 */
export function AppBanner({
  title,
  text,
  kind = "neutral",
  icon,
  dark,
  children,
  style,
  testID,
}: AppBannerProps) {
  const theme = useAppTheme();
  const { fontScale } = useWindowDimensions();

  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;
  const toneColors = toneFromColors(kind, colors);
  const iconName = icon ?? BANNER_ICONS[kind];
  const hasText = Boolean(text && text.length > 0);
  const signMarginTop = Math.max(0, 12 * (fontScale - 1));

  return (
    <View
      {...viewTestProps(testID)}
      style={[styles.container, { backgroundColor: toneColors.back }, style]}
    >
      <View style={[styles.sign, { marginTop: signMarginTop }]}>
        <AppIcon name={iconName} size={24} color={toneColors.ink} />
      </View>
      <View style={styles.words}>
        <View
          accessible
          accessibilityLabel={hasText ? `${title}, ${text}` : title}
          accessibilityLiveRegion="polite"
          style={styles.texts}
        >
          <AppText
            variant="titleMedium"
            weight="semiBold"
            color={toneColors.ink}
            style={styles.title}
          >
            {title}
          </AppText>
          {hasText ? (
            <AppText
              variant="bodyMedium"
              color={colors.onSurface}
              style={styles.text}
            >
              {text}
            </AppText>
          ) : null}
        </View>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    borderRadius: 16,
  },
  sign: {
    flexShrink: 0,
  },
  words: {
    flex: 1,
    gap: 12,
    alignItems: "flex-start",
  },
  texts: {
    gap: 4,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
});
