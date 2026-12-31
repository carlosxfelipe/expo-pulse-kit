import { useEffect, useState } from "react";
import {
  Platform,
  type StyleProp,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from "react-native";

import { AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppInputError } from "./app-input-note";
import { ensureWebAutofillStyle, getWebInputProps } from "./web-autofill";

export interface AppCodeProps {
  label?: string;
  value: string;
  onChangeText: (digits: string) => void;
  length?: number;
  error?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function onlyDigits(text: string, maxLength: number): string {
  let kept = "";
  for (let i = 0; i < text.length && kept.length < maxLength; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      kept += text[i];
    }
  }
  return kept;
}

/**
 * One-time numeric verification code input with individual digit boxes over a
 * single accessible field. Ported from blood-route-kit's `code`.
 */
export function AppCode({
  label,
  value,
  onChangeText,
  length = 6,
  error,
  disabled = false,
  style,
  testID,
}: AppCodeProps) {
  const { colors } = useAppTheme();
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    ensureWebAutofillStyle();
  }, []);

  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const bg = colors.surfaceContainerLow;
  const hasError = Boolean(error && error.length > 0);
  const count = Math.max(length, 1);
  const shown = onlyDigits(value, count);
  const digits = shown.length;
  const webInput = getWebInputProps(bg, "transparent");
  const accName = label ? `${label}, ${count} digits` : `${count} digits`;
  const accHint =
    Platform.OS === "android" && value.length > 0
      ? hasError
        ? `${accName}, ${error}`
        : accName
      : error || undefined;

  return (
    <View
      {...viewTestProps(testID ? `${testID}_wrapper` : undefined)}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      {label ? (
        <AppText
          variant="labelLarge"
          weight="medium"
          color={ink}
          style={styles.label}
        >
          {label}
        </AppText>
      ) : null}

      <View
        {...(Platform.OS === "web" ? ({ dir: "ltr" } as object) : undefined)}
        style={[
          styles.line,
          { maxWidth: 64 * count - 8 },
          Platform.OS !== "web" ? ({ direction: "ltr" } as const) : undefined,
        ]}
      >
        <View
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          pointerEvents="none"
          style={styles.boxes}
        >
          {Array.from({ length: count }, (_, index) => {
            const here =
              !disabled &&
              focused &&
              (index === digits || (index + 1 === count && digits === count));
            const borderColor = disabled
              ? withAlpha(ink, 0.18)
              : hasError
                ? colors.error
                : here
                  ? colors.accent
                  : withAlpha(ink, 0.18);

            return (
              <View
                key={index}
                style={[
                  styles.box,
                  {
                    backgroundColor: disabled ? colors.surface : bg,
                    borderWidth: here || (hasError && !disabled) ? 1.5 : 1,
                    borderColor,
                  },
                ]}
              >
                {index < digits ? (
                  <AppText
                    variant="titleLarge"
                    weight="semiBold"
                    color={disabled ? muted : ink}
                    style={styles.digit}
                  >
                    {shown[index]}
                  </AppText>
                ) : null}
              </View>
            );
          })}
        </View>

        <TextInput
          value={shown}
          onChangeText={(text) => onChangeText(onlyDigits(text, count))}
          keyboardType="number-pad"
          autoCorrect={false}
          editable={!disabled}
          caretHidden
          maxLength={count}
          textContentType="oneTimeCode"
          autoComplete={Platform.OS === "android" ? "sms-otp" : "one-time-code"}
          selectionColor="transparent"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityState={{ disabled }}
          accessibilityHint={accHint}
          {...webInput.props}
          {...testProps(testID, accName)}
          style={[
            styles.ghostInput,
            webInput.style as never,
            Platform.OS === "web" ? { color: "transparent" } : undefined,
          ]}
        />
      </View>

      {hasError && error ? <AppInputError text={error} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
  },
  line: {
    position: "relative",
  },
  boxes: {
    flexDirection: "row",
    gap: 8,
  },
  box: {
    flex: 1,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
  digit: {
    fontSize: 22,
    lineHeight: 28,
    fontVariant: ["tabular-nums"],
  },
  ghostInput: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    fontSize: 16,
    color: "transparent",
    opacity: 0.01,
    outlineStyle: "none" as never,
  },
});
