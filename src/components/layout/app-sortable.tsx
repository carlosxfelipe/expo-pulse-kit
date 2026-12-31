import { useRef, useState } from "react";
import {
  PanResponder,
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIconButton } from "@/components/controls";
import { AppIcon, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

const ROW_HEIGHT = 58;

export interface AppSortableRow {
  id: string;
  title: string;
  subtitle?: string;
}

export interface AppSortableProps {
  rows: readonly AppSortableRow[];
  onReorder: (nextRows: AppSortableRow[]) => void;
  bordered?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function reorderRows(
  list: readonly AppSortableRow[],
  from: number,
  to: number,
): AppSortableRow[] {
  const next = [...list];
  const [moved] = next.splice(from, 1);
  if (!moved) return next;
  next.splice(to, 0, moved);
  return next;
}

/**
 * Reorderable row list supporting both grip drag gestures and accessible
 * tap-to-pick / tap-to-place reordering. Ported from blood-route-kit's `sortable`.
 */
export function AppSortable({
  rows,
  onReorder,
  bordered = false,
  style,
  testID,
}: AppSortableProps) {
  const { colors } = useAppTheme();
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [dragState, setDragState] = useState<{
    index: number;
    offsetY: number;
  } | null>(null);

  const latestRef = useRef({ rows, onReorder });
  latestRef.current = { rows, onReorder };

  const dragRef = useRef<{
    startIndex: number;
    currentIndex: number;
    moved: boolean;
  } | null>(null);

  const ink = colors.onSurface;
  const mutedGrip = withAlpha(ink, 0.45);
  const border = withAlpha(ink, 0.1);
  const pickedBg = withAlpha(colors.accent, 0.08);

  const handleGripPress = (index: number) => {
    if (pickedIndex === null) {
      setPickedIndex(index);
      return;
    }
    if (pickedIndex === index) {
      setPickedIndex(null);
      return;
    }
    onReorder(reorderRows(rows, pickedIndex, index));
    setPickedIndex(null);
  };

  const handleRowPress = (index: number) => {
    if (pickedIndex === null) return;
    if (pickedIndex !== index) {
      onReorder(reorderRows(rows, pickedIndex, index));
    }
    setPickedIndex(null);
  };

  const createGripResponder = (rowIndex: number) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > 4,
      onPanResponderGrant: () => {
        dragRef.current = {
          startIndex: rowIndex,
          currentIndex: rowIndex,
          moved: false,
        };
      },
      onPanResponderMove: (_, gesture) => {
        const drag = dragRef.current;
        if (!drag) return;
        if (!drag.moved && Math.abs(gesture.dy) <= 4) return;
        drag.moved = true;

        const currentRows = latestRef.current.rows;
        const delta = Math.round(gesture.dy / ROW_HEIGHT);
        const targetIndex = Math.max(
          0,
          Math.min(currentRows.length - 1, drag.startIndex + delta),
        );

        if (targetIndex !== drag.currentIndex) {
          const next = reorderRows(currentRows, drag.currentIndex, targetIndex);
          drag.currentIndex = targetIndex;
          latestRef.current.onReorder(next);
        }

        const residual =
          gesture.dy - (drag.currentIndex - drag.startIndex) * ROW_HEIGHT;
        setDragState({ index: drag.currentIndex, offsetY: residual });
      },
      onPanResponderRelease: () => {
        const drag = dragRef.current;
        dragRef.current = null;
        setDragState(null);
        if (drag && !drag.moved) {
          handleGripPress(rowIndex);
        } else {
          setPickedIndex(null);
        }
      },
      onPanResponderTerminate: () => {
        dragRef.current = null;
        setDragState(null);
      },
    });

  return (
    <View
      accessibilityRole="list"
      accessibilityLiveRegion={Platform.OS === "android" ? "polite" : undefined}
      {...viewTestProps(testID)}
      style={[styles.container, style]}
    >
      {rows.map((row, index) => {
        const isDragged = dragState?.index === index;
        const isPicked = pickedIndex === index;
        const panHandlers = createGripResponder(index).panHandlers;
        const webCursor: ViewStyle["cursor"] =
          Platform.OS === "web"
            ? pickedIndex !== null
              ? "pointer"
              : "default"
            : undefined;
        const borderWidth = isPicked || isDragged ? 1.5 : bordered ? 1 : 0;
        const borderColor =
          isPicked || isDragged
            ? colors.accent
            : bordered
              ? border
              : "transparent";

        return (
          <View
            key={row.id}
            style={[
              styles.rowWrap,
              {
                backgroundColor: colors.surfaceContainerLow,
                borderWidth,
                borderColor,
              },
              isPicked && { backgroundColor: pickedBg },
              isDragged && {
                backgroundColor: colors.surfaceContainerHigh,
                transform: [{ translateY: dragState.offsetY }],
                zIndex: 10,
                shadowColor: colors.shadow,
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.18,
                shadowRadius: 24,
                elevation: 6,
              },
            ]}
          >
            <Pressable
              onPress={() => handleRowPress(index)}
              disabled={pickedIndex === null}
              {...testProps(
                testID ? `${testID}_row_${index}` : undefined,
                pickedIndex !== null
                  ? `Move item here, position ${index + 1}`
                  : row.title,
              )}
              style={[
                styles.rowBody,
                webCursor ? { cursor: webCursor } : undefined,
              ]}
            >
              <View
                {...panHandlers}
                accessibilityRole="button"
                accessibilityLabel={`Reorder ${row.title}`}
                accessibilityHint={
                  isPicked
                    ? "Selected. Tap another row to place."
                    : "Drag or double-tap to reorder."
                }
                {...testProps(testID ? `${testID}_grip_${index}` : undefined)}
                style={[
                  styles.grip,
                  Platform.OS === "web" && { cursor: "grab" },
                ]}
              >
                <AppIcon
                  name="grip-vertical"
                  size={20}
                  color={isPicked || isDragged ? colors.accent : mutedGrip}
                />
              </View>

              <View style={styles.textWrap}>
                <AppText variant="bodyLarge" weight="semiBold" style={styles.titleText}>
                  {row.title}
                </AppText>
                {row.subtitle ? (
                  <AppText variant="bodySmall" color="muted">
                    {row.subtitle}
                  </AppText>
                ) : null}
              </View>

              {pickedIndex !== null && !isPicked ? (
                <AppIconButton
                  name="arrow-up-down"
                  size={18}
                  color={colors.accent}
                  accessibilityLabel={`Place at position ${index + 1}`}
                  onPress={() => handleRowPress(index)}
                  style={styles.placeBtn}
                />
              ) : null}
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  rowWrap: {
    minHeight: ROW_HEIGHT,
    borderRadius: 14,
    justifyContent: "center",
  },
  rowBody: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: ROW_HEIGHT,
    paddingVertical: 4,
    paddingRight: 12,
    paddingLeft: 4,
    gap: 4,
  },
  grip: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  titleText: {
    fontSize: 17,
    lineHeight: 23,
  },
  placeBtn: {
    width: 36,
    height: 36,
  },
});
