import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

export interface AppDividerProps {
  inset?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Thin 1px horizontal separator between rows inside a card or list.
 * Ported from blood-route-kit's `divider`.
 */
export function AppDivider({ inset = 0, style, testID }: AppDividerProps) {
  const { colors } = useAppTheme();

  return (
    <View
      {...viewTestProps(testID)}
      style={[
        styles.line,
        {
          marginHorizontal: inset,
          backgroundColor: withAlpha(colors.onSurface, 0.1),
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  line: {
    height: 1,
  },
});
