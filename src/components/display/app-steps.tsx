import {
  Platform,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { testProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppText } from "./app-text";

export interface AppStepsProps {
  titles: readonly string[];
  current: number;
  stepWord?: string;
  ofWord?: string;
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Multi-page flow progress indicator with active/upcoming segment height
 * contrast and TalkBack updates. Ported from blood-route-kit's `steps`.
 */
export function AppSteps({
  titles,
  current,
  stepWord = "Step",
  ofWord = "of",
  tint,
  style,
  testID,
}: AppStepsProps) {
  const { colors } = useAppTheme();
  if (titles.length === 0) {
    return null;
  }

  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const accent = tint ?? colors.primary;
  const at = Math.min(Math.max(current, 0), titles.length - 1);
  const place = `${stepWord} ${at + 1} ${ofWord} ${titles.length}`;

  return (
    <View
      accessible
      accessibilityLiveRegion={Platform.OS === "android" ? "polite" : undefined}
      {...testProps(testID, `${place}, ${titles[at]}`)}
      style={[styles.root, style]}
    >
      <View style={styles.words}>
        <AppText variant="bodyMedium" color={muted} style={styles.place}>
          {place}
        </AppText>
        <AppText
          variant="titleLarge"
          weight="semiBold"
          color={ink}
          style={styles.title}
        >
          {titles[at]}
        </AppText>
      </View>

      <View style={styles.bar}>
        {titles.map((title, index) => {
          const done = index <= at;
          return (
            <View
              key={`${index}_${title}`}
              style={[
                styles.segment,
                {
                  height: done ? 6 : 2,
                  backgroundColor: done ? accent : colors.surfaceContainerHigh,
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: 10,
  },
  words: {
    gap: 2,
  },
  place: {
    fontSize: 14,
    lineHeight: 20,
    fontVariant: ["tabular-nums"],
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 6,
  },
  segment: {
    flex: 1,
    borderRadius: 3,
  },
});
