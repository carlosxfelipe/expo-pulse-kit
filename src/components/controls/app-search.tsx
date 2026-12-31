import { useEffect, useState } from "react";
import {
  Platform,
  type StyleProp,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from "react-native";

import { AppIcon } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppIconButton } from "./app-icon-button";
import { ensureWebAutofillStyle, getWebInputProps } from "./web-autofill";

export interface AppSearchProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  clearLabel?: string;
  disabled?: boolean;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Search input with leading search icon, focus border, and trailing clear button
 * when non-empty. Ported from blood-route-kit's `search`.
 */
export function AppSearch({
  label,
  value,
  onChangeText,
  clearLabel = "Clear",
  disabled = false,
  borderRadius = 14,
  style,
  testID,
}: AppSearchProps) {
  const { colors, typography } = useAppTheme();
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    ensureWebAutofillStyle();
  }, []);

  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const webInput = getWebInputProps(colors.surfaceContainerLow, ink);
  const showClear = value.length > 0 && !disabled;

  return (
    <View
      {...viewTestProps(testID ? `${testID}_container` : undefined)}
      style={[
        styles.outer,
        {
          borderRadius,
          backgroundColor: colors.surfaceContainerLow,
          borderWidth: focused ? 1.5 : 1,
          borderColor: focused ? colors.accent : withAlpha(ink, 0.18),
        },
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.glass}>
        <AppIcon name="search" size={20} color={muted} />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor={muted}
        keyboardType="default"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        editable={!disabled}
        selectionColor={colors.accent}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityState={{ disabled }}
        accessibilityHint={
          Platform.OS === "android" && value.length > 0 ? label : undefined
        }
        {...webInput.props}
        {...testProps(testID, label)}
        style={[
          typography.bodyLarge,
          styles.input,
          { color: ink, paddingRight: showClear ? 0 : 14 },
          webInput.style as never,
        ]}
      />
      {showClear ? (
        <View style={styles.end}>
          <AppIconButton
            name="x"
            size={18}
            color={muted}
            accessibilityLabel={clearLabel}
            onPress={() => onChangeText("")}
            testID={testID ? `${testID}_clear` : undefined}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
  },
  disabled: {
    opacity: 0.6,
  },
  glass: {
    justifyContent: "center",
    marginLeft: 14,
    marginRight: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingLeft: 0,
    paddingVertical: 12,
    fontSize: 16,
    outlineStyle: "none" as never,
  },
  end: {
    justifyContent: "center",
  },
});
