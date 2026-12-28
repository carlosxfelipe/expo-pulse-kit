import {
  MaterialDesignIcons,
  type MaterialDesignIconsIconName,
} from "@react-native-vector-icons/material-design-icons";
import { useEffect, useState } from "react";
import { Platform, Text, type StyleProp, type TextStyle } from "react-native";

import { testProps } from "@/constants/test-ids";

export type AppIconName = MaterialDesignIconsIconName;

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
  // On web SSR, ExpoFontLoader is absent so MaterialDesignIcons renders a glyph,
  // whereas on the client it initially renders "" while loading the font.
  // Defer rendering MaterialDesignIcons until after hydration on web.
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== "web");

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  if (!hasHydrated) {
    return (
      <Text
        selectable={false}
        style={[
          { fontSize: size, lineHeight: size, width: size, height: size },
          style,
        ]}
        {...testProps(testID, accessibilityLabel)}
      />
    );
  }

  return (
    <MaterialDesignIcons
      name={name}
      size={size}
      color={color}
      style={style}
      {...testProps(testID, accessibilityLabel)}
    />
  );
}
