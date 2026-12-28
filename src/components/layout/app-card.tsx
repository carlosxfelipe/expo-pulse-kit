import { createContext, type ReactNode, useContext } from "react";
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  type TextStyle,
  View,
  type ViewStyle,
} from "react-native";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import {
  BloodDarkTheme,
  BloodLightTheme,
  useAppTheme,
  withAlpha,
} from "@/theme";

const CardDarkContext = createContext<boolean | undefined>(undefined);

function useResolvedCardTheme(dark?: boolean) {
  const theme = useAppTheme();
  const contextDark = useContext(CardDarkContext);
  const effectiveDark = dark ?? contextDark;

  if (effectiveDark === undefined) {
    return {
      isDark: theme.isDark,
      colors: theme.colors,
    };
  }

  return {
    isDark: effectiveDark,
    colors: effectiveDark ? BloodDarkTheme.colors : BloodLightTheme.colors,
  };
}

export interface AppCardProps {
  direction?: "column" | "row";
  justify?: ViewStyle["justifyContent"];
  radius?: number;
  padding?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  gap?: number;
  bordered?: boolean;
  dark?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export interface AppCardButtonProps extends Omit<AppCardProps, "onPress"> {
  onPress: () => void;
}

export interface AppCardHeaderProps {
  title: string;
  subtitle?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}

export interface AppCardFooterProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export interface AppCardTextProps {
  children: ReactNode;
  dark?: boolean;
  style?: StyleProp<TextStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Elevated container grouping related content using the app theme surface palette.
 * Ported from blood-route-kit's `card`.
 */
export function AppCard({
  direction = "column",
  justify,
  radius = 16,
  padding = 16,
  paddingHorizontal,
  paddingVertical,
  gap = 4,
  bordered = false,
  dark,
  onPress,
  disabled = false,
  children,
  style,
  testID,
  accessibilityLabel,
}: AppCardProps) {
  const { colors } = useResolvedCardTheme(dark);
  const ink = colors.onSurface;
  const hasSplitPadding =
    paddingHorizontal !== undefined || paddingVertical !== undefined;

  const surfaceStyle: ViewStyle = {
    flexDirection: direction,
    justifyContent: justify,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius,
    borderWidth: bordered ? 1 : undefined,
    borderColor: bordered ? withAlpha(ink, 0.1) : undefined,
    padding: hasSplitPadding ? undefined : padding,
    paddingHorizontal: hasSplitPadding
      ? (paddingHorizontal ?? padding)
      : undefined,
    paddingVertical: hasSplitPadding ? (paddingVertical ?? padding) : undefined,
    gap,
  };

  if (onPress) {
    return (
      <CardDarkContext.Provider value={dark}>
        <Pressable
          onPress={onPress}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          {...testProps(testID, accessibilityLabel)}
          style={({ pressed }) => [
            surfaceStyle,
            pressed && !disabled && styles.pressedCard,
            disabled && styles.disabledCard,
            style,
          ]}
        >
          {children}
        </Pressable>
      </CardDarkContext.Provider>
    );
  }

  return (
    <CardDarkContext.Provider value={dark}>
      <View {...viewTestProps(testID)} style={[surfaceStyle, style]}>
        {children}
      </View>
    </CardDarkContext.Provider>
  );
}

/**
 * Interactive card that acts as a single button triggering `onPress`.
 * Ported from blood-route-kit's `card_button`.
 */
export function AppCardButton({
  onPress,
  ...rest
}: AppCardButtonProps) {
  return <AppCard onPress={onPress} {...rest} />;
}

/**
 * Header block for a card with an accessible heading title and optional subtitle.
 */
export function AppCardHeader({
  title,
  subtitle,
  dark,
  style,
}: AppCardHeaderProps) {
  return (
    <View style={[styles.header, style]}>
      <AppCardTitle dark={dark} accessibilityRole="header">
        {title}
      </AppCardTitle>
      {subtitle ? <AppCardText dark={dark}>{subtitle}</AppCardText> : null}
    </View>
  );
}

/**
 * Wrapping action row at the bottom of a card.
 */
export function AppCardFooter({ children, style }: AppCardFooterProps) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

/**
 * Primary title text inside a card.
 */
export function AppCardTitle({
  children,
  dark,
  style,
  testID,
  accessibilityLabel,
  ...rest
}: AppCardTextProps & { accessibilityRole?: "header" | "text" }) {
  const { colors } = useResolvedCardTheme(dark);

  return (
    <AppText
      variant="titleMedium"
      weight="semiBold"
      color={colors.onSurface}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      style={[styles.cardTitle, style]}
      {...rest}
    >
      {children}
    </AppText>
  );
}

/**
 * Muted secondary text inside a card.
 */
export function AppCardText({
  children,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppCardTextProps) {
  const { colors } = useResolvedCardTheme(dark);

  return (
    <AppText
      variant="bodyMedium"
      color={withAlpha(colors.onSurface, 0.6)}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      style={[styles.cardText, style]}
    >
      {children}
    </AppText>
  );
}

const styles = StyleSheet.create({
  pressedCard: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabledCard: {
    opacity: 0.5,
  },
  header: {
    gap: 4,
    paddingBottom: 8,
  },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingTop: 12,
  },
  cardTitle: {
    fontSize: 17,
    lineHeight: 23,
  },
  cardText: {
    fontSize: 15,
    lineHeight: 21,
  },
});
