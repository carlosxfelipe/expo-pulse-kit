import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components";
import { testIds, viewTestProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

/**
 * Minimal template for a pushed stack screen.
 * Ported from blood-route-kit's `detail_screen`.
 */
export default function DetailScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isIos = Platform.OS === "ios";

  return (
    <View
      {...viewTestProps(testIds.detail.screen)}
      style={[styles.screen, { backgroundColor: colors.surface }]}
    >
      <ScrollView
        {...viewTestProps(testIds.detail.scroll)}
        contentInsetAdjustmentBehavior={isIos ? "automatic" : undefined}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: 16 + insets.left,
            paddingRight: 16 + insets.right,
            paddingBottom: 24 + (isIos ? insets.bottom : 0),
          },
        ]}
      >
        <AppText
          variant="bodyLarge"
          color={colors.onSurface}
          testID={testIds.detail.text}
          style={styles.text}
        >
          Hello, world!
        </AppText>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingTop: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
});
