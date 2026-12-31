import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, type AppIconName, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppBottomSheet } from "./app-bottom-sheet";

export interface AppMenuItem {
  title: string;
  icon?: AppIconName;
  danger?: boolean;
  disabled?: boolean;
}

export interface AppMenuSheetProps {
  visible: boolean;
  title: string;
  items: readonly AppMenuItem[];
  onSelect: (index: number) => void;
  onClose: () => void;
  half?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  closeButtonTestID?: string;
}

/**
 * Contextual action sheet built on `AppBottomSheet` with `menu` / `menuitem`
 * accessibility roles. Ported from blood-route-kit's `menu_sheet`.
 */
export function AppMenuSheet({
  visible,
  title,
  items,
  onSelect,
  onClose,
  half = true,
  style,
  testID,
  closeButtonTestID,
}: AppMenuSheetProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.45);
  const line = withAlpha(ink, 0.1);

  return (
    <AppBottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      half={half}
      grabber
      style={style}
      testID={testID}
      closeButtonTestID={closeButtonTestID}
    >
      <View
        accessibilityRole="menu"
        {...viewTestProps(testID ? `${testID}_items` : undefined)}
      >
        {items.map((item, index) => {
          const disabled = Boolean(item.disabled);
          const color = disabled ? muted : item.danger ? colors.error : ink;
          const webCursor: ViewStyle["cursor"] =
            Platform.OS === "web"
              ? disabled
                ? "not-allowed"
                : "pointer"
              : undefined;

          return (
            <Pressable
              key={`${index}_${item.title}`}
              onPress={() => onSelect(index)}
              disabled={disabled}
              accessibilityRole="menuitem"
              accessibilityState={{ disabled }}
              {...testProps(
                testID ? `${testID}_item_${index}` : undefined,
                item.title,
              )}
              style={({ pressed }) => [
                styles.row,
                webCursor ? { cursor: webCursor } : undefined,
                {
                  borderBottomWidth: index + 1 < items.length ? 1 : 0,
                  borderBottomColor: line,
                },
                disabled && styles.disabled,
                pressed && !disabled && styles.pressed,
              ]}
            >
              {item.icon ? (
                <AppIcon name={item.icon} size={22} color={color} />
              ) : null}
              <AppText
                variant="bodyLarge"
                color={color}
                style={styles.itemTitle}
              >
                {item.title}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </AppBottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    minHeight: 48,
    paddingVertical: 12,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.6,
  },
  itemTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
});
