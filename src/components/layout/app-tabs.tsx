import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

export interface AppTabsProps {
  titles: readonly string[];
  activeIndex: number;
  onSelect: (index: number) => void;
  disabledIndices?: readonly number[];
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Content-level underlined tab strip where `activeIndex` is the 0-based
 * selected tab index. Ported from blood-route-kit's `tabs`.
 */
export function AppTabs({
  titles,
  activeIndex,
  onSelect,
  disabledIndices = [],
  tint,
  style,
  testID,
}: AppTabsProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const idleLine = withAlpha(ink, 0.12);
  const accent = tint ?? colors.primary;

  return (
    <View
      accessibilityRole="tablist"
      {...viewTestProps(testID)}
      style={[styles.row, style]}
    >
      {titles.map((title, index) => {
        const selected = index === activeIndex;
        const disabled = disabledIndices.includes(index);
        const line = selected ? 3 : 1;
        const webCursor: ViewStyle["cursor"] =
          Platform.OS === "web"
            ? disabled
              ? "not-allowed"
              : "pointer"
            : undefined;

        return (
          <Pressable
            key={`${index}_${title}`}
            onPress={() => onSelect(index)}
            disabled={disabled}
            accessibilityRole="tab"
            accessibilityState={{ selected, disabled }}
            {...testProps(testID ? `${testID}_${index}` : undefined, title)}
            style={({ pressed }) => [
              styles.tab,
              webCursor ? { cursor: webCursor } : undefined,
              {
                paddingBottom: 13 - line,
                borderBottomWidth: line,
                borderBottomColor: selected ? accent : idleLine,
              },
              pressed && !disabled && styles.pressed,
            ]}
          >
            <AppText
              variant="labelLarge"
              weight="semiBold"
              color={selected ? ink : muted}
              style={[styles.label, disabled && styles.disabledLabel]}
            >
              {title}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  tab: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
  },
  disabledLabel: {
    opacity: 0.5,
  },
});
