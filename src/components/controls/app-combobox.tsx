import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon, AppText } from "@/components/display";
import { AppBottomSheet } from "@/components/layout/app-bottom-sheet";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppSearch } from "./app-search";

const ACCENTS: readonly [string, string][] = [
  ["a", "àáâãäåāăą"],
  ["ae", "æ"],
  ["c", "çćĉċč"],
  ["d", "ďđð"],
  ["e", "èéêëēĕėęě"],
  ["g", "ĝğġģ"],
  ["i", "ìíîïĩīĭįı"],
  ["l", "ĺļľł"],
  ["n", "ñńņň"],
  ["o", "òóôõöøōŏő"],
  ["oe", "œ"],
  ["r", "ŕŗř"],
  ["s", "śŝşšș"],
  ["ss", "ß"],
  ["t", "ţťț"],
  ["u", "ùúûüũūŭůűų"],
  ["y", "ýÿ"],
  ["z", "źżž"],
];

function plainLetter(letter: string): string {
  for (const [plain, group] of ACCENTS) {
    if (group.includes(letter)) return plain;
  }
  return letter;
}

function plainLetters(text: string): string {
  let plain = "";
  for (const char of text.toLowerCase().normalize("NFD")) {
    const code = char.codePointAt(0) ?? 0;
    if (code >= 0x300 && code <= 0x36f) continue;
    plain += code < 0x80 ? char : plainLetter(char);
  }
  return plain;
}

export interface AppComboboxSheetProps {
  visible: boolean;
  title: string;
  options: readonly string[];
  value: number | null;
  query: string;
  onQueryChange: (query: string) => void;
  onSelect: (index: number) => void;
  onClose: () => void;
  searchPlaceholder?: string;
  emptyText?: string;
  moreText?: string;
  maxShown?: number;
  tint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  closeButtonTestID?: string;
}

/**
 * Searchable option sheet built on `AppBottomSheet` and `AppSearch`, with
 * accent-insensitive matching. Ported from blood-route-kit's `combobox_sheet`.
 */
export function AppComboboxSheet({
  visible,
  title,
  options,
  value,
  query,
  onQueryChange,
  onSelect,
  onClose,
  searchPlaceholder = "Search",
  emptyText = "Nothing found",
  moreText = "Search to see the others",
  maxShown = 60,
  tint,
  style,
  testID,
  closeButtonTestID,
}: AppComboboxSheetProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const accent = tint ?? colors.primary;
  const line = withAlpha(ink, 0.1);
  const limit = Math.max(maxShown, 1);
  const want = plainLetters(query);

  const matched: { index: number; label: string }[] = [];
  let hasMore = false;
  for (let index = 0; index < options.length; index += 1) {
    const label = options[index];
    if (want.length > 0 && !plainLetters(label).includes(want)) {
      continue;
    }
    if (matched.length >= limit) {
      hasMore = true;
      break;
    }
    matched.push({ index, label });
  }

  const endMessage =
    matched.length === 0 ? emptyText : hasMore ? moreText : null;

  return (
    <AppBottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      half={false}
      grabber
      style={style}
      testID={testID}
      closeButtonTestID={closeButtonTestID}
    >
      <AppSearch
        label={searchPlaceholder}
        value={query}
        onChangeText={onQueryChange}
        testID={testID ? `${testID}_find` : undefined}
      />
      <View
        accessibilityRole="radiogroup"
        {...viewTestProps(testID ? `${testID}_options` : undefined)}
      >
        {matched.map(({ index, label }) => {
          const selected = value === index;
          const webCursor: ViewStyle["cursor"] =
            Platform.OS === "web" ? "pointer" : undefined;

          return (
            <Pressable
              key={`${index}_${label}`}
              onPress={() => onSelect(index)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              {...testProps(
                testID ? `${testID}_option_${index}` : undefined,
                label,
              )}
              style={({ pressed }) => [
                styles.optionRow,
                webCursor ? { cursor: webCursor } : undefined,
                { borderBottomColor: line },
                pressed && styles.pressed,
              ]}
            >
              <AppText
                variant="bodyLarge"
                weight={selected ? "semiBold" : "regular"}
                color={ink}
                style={styles.optionTitle}
              >
                {label}
              </AppText>
              {selected ? (
                <AppIcon name="check" size={22} color={accent} />
              ) : null}
            </Pressable>
          );
        })}
      </View>
      {endMessage ? (
        <View
          accessible
          accessibilityLabel={endMessage}
          accessibilityLiveRegion={
            Platform.OS === "android" ? "polite" : undefined
          }
        >
          <AppText
            variant="bodyMedium"
            color={withAlpha(ink, 0.6)}
            style={styles.endText}
          >
            {endMessage}
          </AppText>
        </View>
      ) : null}
    </AppBottomSheet>
  );
}

const styles = StyleSheet.create({
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 48,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  pressed: {
    opacity: 0.6,
  },
  optionTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  endText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
