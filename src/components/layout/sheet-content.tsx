import { type ReactNode, useEffect, useState } from "react";
import {
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppIcon, AppText } from "@/components/display";
import { testProps } from "@/constants/test-ids";
import { BloodDarkTheme, BloodLightTheme, useAppTheme } from "@/theme";

export function useResolvedSheetPalette(dark?: boolean) {
  const theme = useAppTheme();
  const resolvedDark = dark ?? theme.isDark;
  const colors =
    dark === undefined
      ? theme.colors
      : dark
        ? BloodDarkTheme.colors
        : BloodLightTheme.colors;

  return {
    resolvedDark,
    colors,
    ink: colors.onSurface,
    panelBg: colors.surfaceContainerLow,
    pillBg: colors.surfaceContainerHigh,
  };
}

export interface SheetHeaderProps {
  title: string;
  closeLabel: string;
  ink: string;
  pillBg: string;
  paddingTop: number;
  onClose: () => void;
  closeButtonTestID?: string;
}

export function SheetHeader({
  title,
  closeLabel,
  ink,
  pillBg,
  paddingTop,
  onClose,
  closeButtonTestID,
}: SheetHeaderProps) {
  return (
    <View style={[styles.header, { paddingTop }]}>
      <AppText
        variant="titleLarge"
        weight="semiBold"
        color={ink}
        selectable={false}
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
      </AppText>

      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        {...testProps(closeButtonTestID, closeLabel)}
        style={({ pressed }) => [
          styles.closeButton,
          pressed && styles.closeButtonPressed,
        ]}
      >
        <View style={[styles.closePill, { backgroundColor: pillBg }]}>
          <AppIcon name="x" size={18} color={ink} />
        </View>
      </Pressable>
    </View>
  );
}

export interface SheetScrollBodyProps {
  children: ReactNode;
  bottomExtraPadding?: number;
  style?: StyleProp<ViewStyle>;
}

export function SheetScrollBody({
  children,
  bottomExtraPadding = 0,
  style,
}: SheetScrollBodyProps) {
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    if (Platform.OS === "web") {
      return;
    }

    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const bottomPadding = Math.max(insets.bottom, keyboardHeight) + 20;

  return (
    <ScrollView
      style={[styles.scroll, style]}
      nestedScrollEnabled
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: bottomPadding + bottomExtraPadding },
      ]}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  title: {
    flex: 1,
    fontSize: 20,
    lineHeight: 26,
  },
  closeButton: {
    minWidth: 48,
    minHeight: 48,
    marginVertical: -6,
    marginRight: -6,
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonPressed: {
    opacity: 0.7,
  },
  closePill: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    gap: 16,
  },
});
