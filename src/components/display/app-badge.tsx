import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { testProps, viewTestProps } from "@/constants/test-ids";
import { type Tone, toneFromColors, useAppTheme } from "@/theme";

import { AppText } from "./app-text";

export interface AppBadgeProps {
  text: string;
  kind?: Tone;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface AppBadgeCountProps {
  count: number;
  accessibilityLabel: string;
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Non-interactive semantic status pill (for interactive pills, use `AppChip`).
 * Ported from blood-route-kit's `badge`.
 */
export function AppBadge({
  text,
  kind = "neutral",
  style,
  testID,
}: AppBadgeProps) {
  const { colors } = useAppTheme();
  const c = toneFromColors(kind, colors);

  return (
    <View {...viewTestProps(testID)} style={[styles.row, style]}>
      <View style={[styles.pill, { backgroundColor: c.back }]}>
        <AppText
          variant="labelMedium"
          weight="semiBold"
          color={c.ink}
          style={styles.text}
        >
          {text}
        </AppText>
      </View>
    </View>
  );
}

/**
 * Unread/item counter pill. Shows `"99+"` above 99, renders nothing at 0, and
 * exposes `accessibilityLabel` to screen readers. Ported from `badge_count`.
 */
export function AppBadgeCount({
  count,
  accessibilityLabel,
  tint,
  style,
  testID,
}: AppBadgeCountProps) {
  const { colors } = useAppTheme();
  if (count <= 0) {
    return null;
  }

  const bg = tint ?? colors.primary;

  return (
    <View
      accessible
      {...testProps(testID, accessibilityLabel)}
      style={[styles.row, style]}
    >
      <View style={[styles.countPill, { backgroundColor: bg }]}>
        <AppText
          variant="labelMedium"
          weight="semiBold"
          color={colors.onPrimary}
          style={[styles.text, styles.countText]}
        >
          {count > 99 ? "99+" : String(count)}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 13,
  },
  countPill: {
    alignItems: "center",
    minWidth: 24,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 12,
  },
  text: {
    fontSize: 13,
    lineHeight: 18,
  },
  countText: {
    fontVariant: ["tabular-nums"],
  },
});
