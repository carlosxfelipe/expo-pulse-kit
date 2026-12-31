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

import { AppIconButton } from "./app-icon-button";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const WEEKDAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Calendar date without time; `month` and `day` are 1-based. */
export interface AppDay {
  year: number;
  month: number;
  day: number;
}

export function todayDay(date = new Date()): AppDay {
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  };
}

export function dayWeekday(d: AppDay): number {
  const shift = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4] as const;
  const y = d.month < 3 ? d.year - 1 : d.year;
  return (
    (y +
      Math.floor(y / 4) -
      Math.floor(y / 100) +
      Math.floor(y / 400) +
      shift[d.month - 1] +
      d.day) %
    7
  );
}

export function formatDayText(d: AppDay): string {
  return `${WEEKDAYS[dayWeekday(d)]}, ${MONTHS[d.month - 1]} ${d.day}, ${d.year}`;
}

export function addMonths(d: AppDay, by: number): AppDay {
  const n = d.year * 12 + d.month - 1 + by;
  return {
    year: Math.floor(n / 12),
    month: (((n % 12) + 12) % 12) + 1,
    day: 1,
  };
}

export function sameDay(a: AppDay | null | undefined, b: AppDay): boolean {
  return Boolean(
    a && a.year === b.year && a.month === b.month && a.day === b.day,
  );
}

function dayOrder(d: AppDay): number {
  return d.year * 10_000 + d.month * 100 + d.day;
}

function monthLength(d: AppDay): number {
  if (d.month === 2) {
    return d.year % 4 === 0 && (d.year % 100 !== 0 || d.year % 400 === 0)
      ? 29
      : 28;
  }
  if (d.month === 4 || d.month === 6 || d.month === 9 || d.month === 11) {
    return 30;
  }
  return 31;
}

function monthLabel(d: AppDay): string {
  return `${MONTHS[d.month - 1]} ${d.year}`;
}

export interface AppCalendarProps {
  month: AppDay;
  picked: AppDay | null;
  first: AppDay;
  last: AppDay;
  weekStart?: number;
  tint?: string;
  isDayOpen?: (day: AppDay) => boolean;
  onTurnMonth: (month: AppDay) => void;
  onPickDay: (day: AppDay) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Accessible monthly calendar grid with bounded month navigation, today
 * indicator, and day disabling. Ported from blood-route-kit's `calendar`.
 */
export function AppCalendar({
  month,
  picked,
  first,
  last,
  weekStart = 0,
  tint,
  isDayOpen = () => true,
  onTurnMonth,
  onPickDay,
  style,
  testID,
}: AppCalendarProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const accent = tint ?? colors.primary;

  const currentMonth: AppDay = { ...month, day: 1 };
  const before = addMonths(currentMonth, -1);
  const after = addMonths(currentMonth, 1);
  const canBefore = dayOrder(first) < dayOrder(currentMonth);
  const canAfter = dayOrder(last) >= dayOrder(after);

  const today = todayDay();
  const blank = (dayWeekday(currentMonth) + 7 - weekStart) % 7;
  const days = monthLength(currentMonth);
  const weeks = Math.ceil((blank + days) / 7);

  return (
    <View {...viewTestProps(testID)} style={[styles.root, style]}>
      <View style={styles.head}>
        <AppIconButton
          name="chevron-left"
          size={20}
          color={ink}
          accessibilityLabel={`Previous month, ${monthLabel(before)}`}
          disabled={!canBefore}
          onPress={() => onTurnMonth(before)}
          testID={testID ? `${testID}_before` : undefined}
        />
        <AppText
          variant="titleMedium"
          weight="semiBold"
          color={ink}
          accessibilityRole="header"
          accessibilityLiveRegion={
            Platform.OS === "android" ? "polite" : undefined
          }
          style={styles.monthTitle}
        >
          {monthLabel(currentMonth)}
        </AppText>
        <AppIconButton
          name="chevron-right"
          size={20}
          color={ink}
          accessibilityLabel={`Next month, ${monthLabel(after)}`}
          disabled={!canAfter}
          onPress={() => onTurnMonth(after)}
          testID={testID ? `${testID}_after` : undefined}
        />
      </View>

      <View
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={styles.weekRow}
      >
        {Array.from({ length: 7 }, (_, i) => (
          <AppText
            key={i}
            variant="bodySmall"
            weight="medium"
            color={muted}
            style={styles.weekday}
          >
            {WEEKDAYS_SHORT[(i + weekStart) % 7]}
          </AppText>
        ))}
      </View>

      {Array.from({ length: weeks }, (_, week) => (
        <View key={week} style={styles.weekRow}>
          {Array.from({ length: 7 }, (_, offset) => {
            const index = week * 7 + offset;
            if (index < blank || index >= blank + days) {
              return <View key={`blank_${index}`} style={styles.blankCell} />;
            }
            const day: AppDay = {
              ...currentMonth,
              day: index - blank + 1,
            };
            const works =
              dayOrder(day) >= dayOrder(first) &&
              dayOrder(day) <= dayOrder(last) &&
              isDayOpen(day);
            const selected = sameDay(picked, day);
            const isToday = sameDay(today, day);
            const discBg = !selected
              ? "transparent"
              : works
                ? accent
                : withAlpha(ink, 0.45);
            const webCursor: ViewStyle["cursor"] =
              Platform.OS === "web"
                ? works
                  ? "pointer"
                  : "default"
                : undefined;

            return (
              <Pressable
                key={`day_${day.day}`}
                onPress={() => onPickDay(day)}
                disabled={!works}
                accessibilityRole="button"
                accessibilityState={{ selected, disabled: !works }}
                {...testProps(
                  testID ? `${testID}_d${day.day}` : undefined,
                  isToday
                    ? `Today, ${formatDayText(day)}`
                    : formatDayText(day),
                )}
                style={({ pressed }) => [
                  styles.dayCell,
                  webCursor ? { cursor: webCursor } : undefined,
                  pressed && works && styles.dayPressed,
                ]}
              >
                <View
                  style={[
                    styles.disc,
                    {
                      backgroundColor: discBg,
                      borderWidth: isToday ? 1.5 : 0,
                      borderColor: selected
                        ? discBg
                        : withAlpha(ink, 0.35),
                    },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight={selected || isToday ? "bold" : "regular"}
                    color={
                      selected
                        ? colors.onPrimary
                        : works
                          ? ink
                          : withAlpha(ink, 0.45)
                    }
                    style={[
                      styles.dayText,
                      !works && styles.closedDayText,
                    ]}
                  >
                    {String(day.day)}
                  </AppText>
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: 4,
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
  },
  monthTitle: {
    flex: 1,
    fontSize: 17,
    lineHeight: 23,
    textAlign: "center",
  },
  weekRow: {
    flexDirection: "row",
  },
  weekday: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },
  blankCell: {
    flex: 1,
  },
  dayCell: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  dayPressed: {
    opacity: 0.6,
  },
  disc: {
    minWidth: 40,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  dayText: {
    fontSize: 16,
    lineHeight: 22,
    fontVariant: ["tabular-nums"],
  },
  closedDayText: {
    textDecorationLine: "line-through",
  },
});
