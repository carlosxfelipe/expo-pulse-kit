import {
  Platform,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, AppText } from "@/components/display";
import { viewTestProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

export interface AppInputErrorProps {
  text: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Accessible inline error message for controls, with a `circle-alert` icon
 * and Android polite live region. Ported from blood-route-kit's `input_error`.
 */
export function AppInputError({ text, style, testID }: AppInputErrorProps) {
  const { colors } = useAppTheme();

  return (
    <View
      accessible
      accessibilityLabel={text}
      accessibilityLiveRegion={Platform.OS === "android" ? "polite" : undefined}
      {...viewTestProps(testID)}
      style={[styles.row, style]}
    >
      <AppIcon name="circle-alert" size={14} color={colors.error} />
      <AppText variant="bodySmall" color="error" style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  text: {
    flexShrink: 1,
    fontSize: 13,
    lineHeight: 18,
  },
});
