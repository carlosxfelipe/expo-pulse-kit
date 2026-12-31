import { useEffect, useMemo, useRef, useState } from "react";
import {
  PanResponder,
  Platform,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { AppIcon, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { useScrollLock } from "./keyboard-scroll";

const SORT_GAP = 8;
const SORT_ROW_MIN = 58;
const SNAPPY = { stiffness: 420, damping: 32, mass: 1 } as const;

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

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function reorderRows(
  list: readonly AppSortableRow[],
  from: number,
  to: number,
): AppSortableRow[] {
  if (to < 0 || to >= list.length || from === to) return [...list];
  const next = [...list];
  const [moved] = next.splice(from, 1);
  if (!moved) return next;
  next.splice(to, 0, moved);
  return next;
}

function rowHeight(heights: Record<string, number>, id: string): number {
  return heights[id] ?? SORT_ROW_MIN;
}

function computeReach(
  rows: readonly AppSortableRow[],
  heights: Record<string, number>,
  from: number,
  far: number,
): number {
  let up = 0;
  let down = 0;
  for (let i = 0; i < rows.length; i += 1) {
    if (i < from) {
      up += rowHeight(heights, rows[i].id) + SORT_GAP;
    } else if (i > from) {
      down += rowHeight(heights, rows[i].id) + SORT_GAP;
    }
  }
  return clamp(far, -up, down);
}

function computeLands(
  rows: readonly AppSortableRow[],
  heights: Record<string, number>,
  from: number,
  far: number,
): number {
  const mine = rowHeight(heights, rows[from].id);
  let to = from;
  let gone = 0;

  while (far > 0 && to + 1 < rows.length) {
    const next = rowHeight(heights, rows[to + 1].id);
    if (far <= gone + SORT_GAP + (mine + next) / 2) {
      return to;
    }
    gone += next + SORT_GAP;
    to += 1;
  }

  while (far < 0 && to > 0) {
    const next = rowHeight(heights, rows[to - 1].id);
    if (-far <= gone + SORT_GAP + (mine + next) / 2) {
      return to;
    }
    gone += next + SORT_GAP;
    to -= 1;
  }

  return to;
}

interface SortableRowItemProps {
  row: AppSortableRow;
  index: number;
  isMine: boolean;
  isMoving: boolean;
  isAnyPicked: boolean;
  pickedTitle: string | null;
  asideTarget: number;
  activeDragY: SharedValue<number>;
  bordered: boolean;
  testID?: string;
  onMeasure: (id: string, height: number) => void;
  onGripTouchChange: (held: boolean) => void;
  onDragStart: (index: number) => void;
  onDragMove: (index: number, dy: number) => void;
  onDragEnd: (index: number, dy: number, moved: boolean) => void;
  onDragCancel: () => void;
}

function SortableRowItem({
  row,
  index,
  isMine,
  isMoving,
  isAnyPicked,
  pickedTitle,
  asideTarget,
  activeDragY,
  bordered,
  testID,
  onMeasure,
  onGripTouchChange,
  onDragStart,
  onDragMove,
  onDragEnd,
  onDragCancel,
}: SortableRowItemProps) {
  const { colors } = useAppTheme();
  const [gripPressed, setGripPressed] = useState(false);
  const asideY = useSharedValue(0);

  useEffect(() => {
    if (!isMoving || isMine) {
      asideY.value = 0;
      return;
    }
    asideY.value = withSpring(asideTarget, SNAPPY);
  }, [asideTarget, asideY, isMine, isMoving]);

  const latestRef = useRef({
    index,
    onGripTouchChange,
    onDragStart,
    onDragMove,
    onDragEnd,
    onDragCancel,
  });
  latestRef.current = {
    index,
    onGripTouchChange,
    onDragStart,
    onDragMove,
    onDragEnd,
    onDragCancel,
  };

  const movedRef = useRef(false);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          movedRef.current = false;
          setGripPressed(true);
          latestRef.current.onGripTouchChange(true);
          latestRef.current.onDragStart(latestRef.current.index);
        },
        onPanResponderMove: (_event, gesture) => {
          if (!movedRef.current && Math.abs(gesture.dy) <= 4) {
            return;
          }
          movedRef.current = true;
          latestRef.current.onDragMove(latestRef.current.index, gesture.dy);
        },
        onPanResponderRelease: (_event, gesture) => {
          const moved = movedRef.current;
          movedRef.current = false;
          setGripPressed(false);
          latestRef.current.onGripTouchChange(false);
          latestRef.current.onDragEnd(
            latestRef.current.index,
            gesture.dy,
            moved,
          );
        },
        onPanResponderTerminate: () => {
          movedRef.current = false;
          setGripPressed(false);
          latestRef.current.onGripTouchChange(false);
          latestRef.current.onDragCancel();
        },
      }),
    [],
  );

  const animatedStyle = useAnimatedStyle(() => {
    if (!isMoving) {
      return { transform: [{ translateY: 0 }] };
    }
    return {
      transform: [{ translateY: isMine ? activeDragY.value : asideY.value }],
    };
  }, [isMine, isMoving]);

  const ink = colors.onSurface;
  const mutedGrip = withAlpha(ink, 0.45);
  const borderColor = isMine
    ? colors.accent
    : bordered
      ? withAlpha(ink, 0.1)
      : "transparent";
  const borderWidth = isMine ? 1.5 : bordered ? 1 : 0;
  const gripColor = isAnyPicked && !isMoving ? colors.accent : mutedGrip;

  const webGripStyle: ViewStyle | undefined =
    Platform.OS === "web"
      ? ({
          cursor:
            isMine && isMoving ? "grabbing" : isAnyPicked ? "pointer" : "grab",
          userSelect: "none",
          touchAction: "none",
        } as ViewStyle)
      : undefined;

  const gripLabel =
    isAnyPicked && !isMine && pickedTitle
      ? `Put ${pickedTitle} at position ${index + 1}`
      : `Move ${row.title}`;

  return (
    <Animated.View
      onLayout={(event) => {
        const h = event.nativeEvent.layout.height;
        if (h > 0) {
          onMeasure(row.id, h);
        }
      }}
      {...viewTestProps(testID ? `${testID}_row_${index}` : undefined)}
      style={[
        styles.rowWrap,
        {
          backgroundColor: colors.surfaceContainerLow,
          borderWidth,
          borderColor,
        },
        isMine && isMoving && styles.draggingRow,
        animatedStyle,
      ]}
    >
      <View
        {...panResponder.panHandlers}
        onTouchStart={() => latestRef.current.onGripTouchChange(true)}
        onTouchEnd={() => {
          if (!movedRef.current) {
            latestRef.current.onGripTouchChange(false);
          }
        }}
        onTouchCancel={() => latestRef.current.onGripTouchChange(false)}
        accessibilityRole="button"
        accessibilityState={{ selected: isMine }}
        {...testProps(
          testID ? `${testID}_grip_${index}` : undefined,
          gripLabel,
        )}
        style={[styles.grip, gripPressed && styles.gripPressed, webGripStyle]}
      >
        <AppIcon name="grip-vertical" size={20} color={gripColor} />
      </View>

      <View style={styles.content}>
        <AppText
          variant="bodyLarge"
          weight="semiBold"
          color={ink}
          style={styles.titleText}
        >
          {row.title}
        </AppText>
        {row.subtitle ? (
          <AppText variant="bodySmall" color="onSurfaceVariant">
            {row.subtitle}
          </AppText>
        ) : null}
      </View>
    </Animated.View>
  );
}

/**
 * Accessible drag-and-tap reorderable list styled with app theme card surfaces.
 * Ported from blood-route-kit's `sortable`.
 */
export function AppSortable({
  rows,
  onReorder,
  bordered = false,
  style,
  testID,
}: AppSortableProps) {
  const setScrollLocked = useScrollLock();
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{
    fromIndex: number;
    toIndex: number;
  } | null>(null);

  const heightsRef = useRef<Record<string, number>>({});
  const activeDragY = useSharedValue(0);
  const latestRef = useRef({ rows, onReorder, pickedKey, setScrollLocked });
  latestRef.current = { rows, onReorder, pickedKey, setScrollLocked };

  useEffect(() => {
    return () => {
      latestRef.current.setScrollLocked?.(false);
    };
  }, []);

  const fromByPick =
    pickedKey !== null ? rows.findIndex((r) => r.id === pickedKey) : -1;
  const isMoving = dragState !== null;
  const fromIndex = isMoving ? dragState.fromIndex : fromByPick;
  const hasPicked = fromIndex >= 0 && fromIndex < rows.length;
  const toIndex = isMoving ? dragState.toIndex : fromIndex;
  const stepSize = hasPicked
    ? rowHeight(heightsRef.current, rows[fromIndex].id) + SORT_GAP
    : 0;
  const pickedTitle = hasPicked && !isMoving ? rows[fromIndex].title : null;

  const handleMeasure = (id: string, height: number) => {
    heightsRef.current[id] = height;
  };

  const handleGripTouchChange = (held: boolean) => {
    latestRef.current.setScrollLocked?.(held);
  };

  const handleDragStart = (index: number) => {
    activeDragY.value = 0;
    setDragState(null);
    void index;
  };

  const handleDragMove = (index: number, dy: number) => {
    const currentRows = latestRef.current.rows;
    const clampedY = computeReach(currentRows, heightsRef.current, index, dy);
    activeDragY.value = clampedY;
    const nextTo = computeLands(
      currentRows,
      heightsRef.current,
      index,
      clampedY,
    );
    setDragState((prev) =>
      prev && prev.fromIndex === index && prev.toIndex === nextTo
        ? prev
        : { fromIndex: index, toIndex: nextTo },
    );
  };

  const handleDragEnd = (index: number, dy: number, moved: boolean) => {
    const currentRows = latestRef.current.rows;
    activeDragY.value = 0;
    setDragState(null);

    if (!moved) {
      const currentPicked = latestRef.current.pickedKey;
      const pickedIdx =
        currentPicked !== null
          ? currentRows.findIndex((r) => r.id === currentPicked)
          : -1;
      if (pickedIdx >= 0) {
        if (pickedIdx !== index) {
          latestRef.current.onReorder(
            reorderRows(currentRows, pickedIdx, index),
          );
        }
        setPickedKey(null);
      } else {
        setPickedKey(currentRows[index]?.id ?? null);
      }
      return;
    }

    const clampedY = computeReach(currentRows, heightsRef.current, index, dy);
    const targetTo = computeLands(
      currentRows,
      heightsRef.current,
      index,
      clampedY,
    );
    setPickedKey(null);
    if (targetTo !== index) {
      latestRef.current.onReorder(reorderRows(currentRows, index, targetTo));
    }
  };

  const handleDragCancel = () => {
    activeDragY.value = 0;
    setDragState(null);
  };

  return (
    <View
      accessibilityRole="list"
      accessibilityLiveRegion={Platform.OS === "android" ? "polite" : undefined}
      {...viewTestProps(testID)}
      style={[styles.container, style]}
    >
      {rows.map((row, index) => {
        const isMine = hasPicked && index === fromIndex;
        let asideTarget = 0;
        if (isMoving && hasPicked) {
          if (index > fromIndex && index <= toIndex) {
            asideTarget = -stepSize;
          } else if (index < fromIndex && index >= toIndex) {
            asideTarget = stepSize;
          }
        }

        return (
          <SortableRowItem
            key={row.id}
            row={row}
            index={index}
            isMine={isMine}
            isMoving={isMoving}
            isAnyPicked={hasPicked}
            pickedTitle={pickedTitle}
            asideTarget={asideTarget}
            activeDragY={activeDragY}
            bordered={bordered}
            testID={testID}
            onMeasure={handleMeasure}
            onGripTouchChange={handleGripTouchChange}
            onDragStart={handleDragStart}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SORT_GAP,
  },
  rowWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    minHeight: SORT_ROW_MIN,
    paddingLeft: 4,
    paddingRight: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },
  draggingRow: {
    zIndex: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 6,
  },
  grip: {
    width: 48,
    height: 48,
    flexShrink: 0,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  gripPressed: {
    opacity: 0.6,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  titleText: {
    fontSize: 17,
    lineHeight: 23,
  },
});
