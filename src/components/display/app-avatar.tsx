import { Image, type ImageSource } from "expo-image";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { leafTestProps, viewTestProps } from "@/constants/test-ids";
import { BloodDarkTheme, BloodLightTheme, useAppTheme } from "@/theme";

import { AppIcon, type AppIconName } from "./app-icon";
import { AppText } from "./app-text";

export interface AppAvatarProps {
  name: string;
  size?: number;
  source?: ImageSource | string;
  icon?: AppIconName;
  iconSize?: number;
  backgroundColor?: string;
  textColor?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

function getFirstLetter(word: string): string {
  const first = Array.from(word)[0];
  return first ? first.toUpperCase() : "";
}

function getAvatarInitials(name: string): string {
  const words = name
    .replace(/\u3000/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  const first = getFirstLetter(words[0]);
  if (words.length === 1) return first;
  return `${first}${getFirstLetter(words[words.length - 1])}`;
}

/**
 * Round avatar rendering an optional picture, icon, or initials fallback
 * using the app theme palette. Ported from blood-route-kit's `avatar`.
 */
export function AppAvatar({
  name,
  size = 44,
  source,
  icon,
  iconSize,
  backgroundColor,
  textColor,
  dark,
  style,
  testID,
  accessibilityLabel,
}: AppAvatarProps) {
  const theme = useAppTheme();
  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  const bg = backgroundColor ?? colors.surfaceContainerHigh;
  const fg = textColor ?? colors.onSurface;
  const letters = getAvatarInitials(name);
  const resolvedLabel = accessibilityLabel ?? name;
  const hasLabel =
    (Boolean(icon) && resolvedLabel.length > 0) || letters.length > 0;
  const imageSource =
    typeof source === "string"
      ? source.length > 0
        ? { uri: source }
        : undefined
      : source;

  return (
    <View
      {...(hasLabel
        ? {
            accessibilityRole: "image" as const,
            ...leafTestProps(testID, resolvedLabel),
          }
        : viewTestProps(testID))}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
        },
        style,
      ]}
    >
      {icon ? (
        <AppIcon name={icon} size={iconSize ?? size * 0.42} color={fg} />
      ) : (
        <>
          <AppText
            allowFontScaling={false}
            weight="semiBold"
            color={fg}
            style={{
              fontSize: size * 0.4,
              lineHeight: size * 0.5,
            }}
          >
            {letters}
          </AppText>
          {imageSource ? (
            <Image
              source={imageSource}
              contentFit="cover"
              style={[
                styles.image,
                { width: size, height: size, borderRadius: size / 2 },
              ]}
            />
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexShrink: 0,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    position: "absolute",
    top: 0,
    left: 0,
  },
});
