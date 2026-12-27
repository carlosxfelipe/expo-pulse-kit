import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppButton, AppText } from "@/components/core";
import { testIds, viewTestProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isIos = Platform.OS === "ios";
  const [taps, setTaps] = useState(0);

  const beatScale = useRef(new Animated.Value(1)).current;
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    beatScale.setValue(1.18);
    Animated.spring(beatScale, {
      toValue: 1,
      friction: 4,
      tension: 180,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [beatScale, taps]);

  const compact = height < 600;
  const availH = height - insets.top - insets.bottom - 280;
  const byH = clamp(availH * 0.68, 40, 168);
  const byW = clamp((width - 48) * 0.5, 40, 168);
  const counterSize = Math.min(byH, byW);
  const counterLineHeight = counterSize * 1.05;

  return (
    <View
      {...viewTestProps(testIds.home.screen)}
      style={[styles.screen, { backgroundColor: colors.surface }]}
    >
      <ScrollView
        {...viewTestProps(testIds.home.scroll)}
        contentInsetAdjustmentBehavior={isIos ? "automatic" : undefined}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: compact ? 12 : 20,
            paddingLeft: 16 + insets.left,
            paddingRight: 16 + insets.right,
            paddingBottom: isIos ? 28 : 28 + insets.bottom,
            gap: compact ? 6 : 10,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.counterWrap}>
          <Animated.Text
            testID={testIds.home.counterText}
            accessibilityLabel={String(taps)}
            style={[
              styles.counterText,
              {
                color: colors.onSurface,
                fontSize: counterSize,
                lineHeight: counterLineHeight,
                transform: [{ scale: beatScale }],
              },
            ]}
          >
            {String(taps)}
          </Animated.Text>
        </View>

        <AppText
          variant="headlineMedium"
          style={compact ? styles.titleCompact : styles.title}
          testID={testIds.home.title}
        >
          Your app, in Expo
        </AppText>

        <AppText
          variant="bodyLarge"
          color="onSurfaceVariant"
          style={[styles.subtitle, compact && styles.subtitleCompact]}
          testID={testIds.home.subtitle}
        >
          Edit src/app/(tabs)/(home)/index.tsx and save. The screen follows and
          the count stays.
        </AppText>

        <AppButton
          label="Tap"
          fullWidth
          height={52}
          borderRadius={16}
          onPress={() => setTaps((prev) => prev + 1)}
          testID={testIds.home.tapButton}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  counterWrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
  counterText: {
    fontWeight: "700",
    letterSpacing: -4,
    fontVariant: ["tabular-nums"],
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  titleCompact: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "700",
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 24,
    marginBottom: 14,
  },
  subtitleCompact: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 6,
  },
});
