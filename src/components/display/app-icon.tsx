import { Lucide, type LucideIconName } from "@react-native-vector-icons/lucide";
import { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
} from "react-native";

import { testProps } from "@/constants/test-ids";

/**
 * To switch back to Material Design Icons:
 * 1. `npx expo install @react-native-vector-icons/material-design-icons`
 *    (`npm uninstall @react-native-vector-icons/lucide` and remove it from `app.json` plugins)
 * 2. Swap `Lucide` -> `MaterialDesignIcons` here, in `src/app/_layout.tsx` (`WEB_FONTS`),
 *    and in `src/layouts/native-tabs.tsx`, then update icon names across `src/`.
 */
export type AppIconName = LucideIconName;

export interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export function AppIcon({
  name,
  size = 24,
  color,
  style,
  testID,
  accessibilityLabel,
}: AppIconProps) {
  // On web SSR, ExpoFontLoader is absent so Lucide renders a glyph,
  // whereas on the client it initially renders "" while loading the font.
  // Defer rendering Lucide until after hydration on web.
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== "web");

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  if (!hasHydrated) {
    return (
      <Text
        selectable={false}
        style={[
          styles.icon,
          { fontSize: size, lineHeight: size, width: size, height: size },
          style,
        ]}
        {...testProps(testID, accessibilityLabel)}
      />
    );
  }

  return (
    <Lucide
      name={name}
      size={size}
      color={color}
      style={[styles.icon, style]}
      {...testProps(testID, accessibilityLabel)}
    />
  );
}

const styles = StyleSheet.create({
  icon: {
    flexShrink: 0,
  },
});
