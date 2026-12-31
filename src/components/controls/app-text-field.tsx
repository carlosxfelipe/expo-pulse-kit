import {
  type ComponentRef,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type ReturnKeyTypeOptions,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";

import { testProps, viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

import { AppIcon, type AppIconName, AppText } from "@/components/display";
import { AppInputError } from "./app-input-note";
import {
  ensureWebAutofillStyle,
  getWebInputProps,
  useWebAutofillDetection,
  webDataAttr,
} from "./web-autofill";

export function countTextChars(text: string): number {
  let count = 0;
  for (const _ of text) {
    count += 1;
  }
  return count;
}

export interface AppTextFieldProps {
  value?: string;
  onChangeText?: (text: string) => void;
  label: string;
  hintText?: string;
  prefixIcon?: AppIconName;
  suffixIcon?: ReactNode;
  obscureText?: boolean;
  enableVisibilityToggle?: boolean;
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  autoComplete?: TextInputProps["autoComplete"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  errorText?: string;
  onSubmitEditing?: () => void;
  enabled?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  showCount?: boolean;
  borderRadius?: number;
  labelBackgroundColor?: string;
  inputRef?: RefObject<ComponentRef<typeof TextInput> | null>;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export function AppTextField({
  value,
  onChangeText,
  label,
  hintText,
  prefixIcon,
  suffixIcon,
  obscureText = false,
  enableVisibilityToggle = false,
  keyboardType,
  returnKeyType,
  autoComplete,
  autoCapitalize,
  errorText,
  onSubmitEditing,
  enabled = true,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  showCount = false,
  borderRadius = 14,
  labelBackgroundColor,
  inputRef: externalInputRef,
  style,
  testID,
  accessibilityLabel,
}: AppTextFieldProps) {
  const { colors, typography } = useAppTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isObscured, setIsObscured] = useState(obscureText);
  const [internalText, setInternalText] = useState(value ?? "");
  const [isAutofilled, setIsAutofilled] = useState(false);
  const internalInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const inputRef = externalInputRef ?? internalInputRef;

  useEffect(() => {
    ensureWebAutofillStyle();
  }, []);

  useWebAutofillDetection(inputRef, setIsAutofilled);

  useEffect(() => {
    setIsObscured(obscureText);
  }, [obscureText]);

  const prevValueRef = useRef(value);

  useEffect(() => {
    const prevValue = prevValueRef.current;
    prevValueRef.current = value;

    // Only clear autofill state when a non-empty controlled value is cleared to "".
    if (
      prevValue !== undefined &&
      prevValue !== "" &&
      value === "" &&
      isAutofilled
    ) {
      setIsAutofilled(false);
    }
  }, [value, isAutofilled]);

  const currentValue = value ?? internalText;
  const isMultiline = multiline && !isObscured;
  const hasValue = currentValue.length > 0;
  const isFloated = isFocused || hasValue || isAutofilled;
  const hasError = Boolean(errorText);
  const hasCount = Boolean(showCount && maxLength && maxLength > 0);
  const charCount = hasCount ? countTextChars(currentValue) : 0;
  const overLimit =
    hasCount && maxLength !== undefined && charCount > maxLength;
  const showError = hasError || overLimit;
  const accentColor = colors.accent;

  const floatAnim = useRef(new Animated.Value(isFloated ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(floatAnim, {
      toValue: isFloated ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [floatAnim, isFloated]);

  const borderColor = showError
    ? colors.error
    : isFocused
      ? accentColor
      : withAlpha(colors.onSurface, 0.18);
  const borderWidth = isFocused || showError ? 1.5 : 1;

  const restingLeft = prefixIcon ? 40 : 10;
  const floatedLeft = 10;

  const animatedLabelTop = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, -9],
  });
  const animatedLabelLeft = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [restingLeft, floatedLeft],
  });
  const animatedLabelFontSize = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 12],
  });

  const labelColor = showError
    ? colors.error
    : isFocused
      ? accentColor
      : colors.onSurfaceVariant;

  const handleChangeText = (next: string) => {
    if (next.length === 0 && isAutofilled) {
      setIsAutofilled(false);
    }
    if (value === undefined) {
      setInternalText(next);
    }
    onChangeText?.(next);
  };

  const webInput = getWebInputProps(
    colors.surfaceContainerLow,
    colors.onSurface,
  );

  const effectiveSuffix =
    suffixIcon ??
    (enableVisibilityToggle ? (
      <Pressable
        onPress={() => setIsObscured((prev) => !prev)}
        hitSlop={8}
        accessibilityRole="button"
        {...testProps(
          testID ? `${testID}_toggle_visibility` : undefined,
          isObscured ? "Show password" : "Hide password",
        )}
        style={styles.toggleButton}
      >
        <AppIcon
          name={isObscured ? "eye" : "eye-off"}
          size={20}
          color={colors.onSurfaceVariant}
        />
      </Pressable>
    ) : null);

  return (
    <View
      {...viewTestProps(testID ? `${testID}_wrapper` : undefined)}
      style={[styles.wrapper, style]}
    >
      <View
        {...viewTestProps(testID ? `${testID}_container` : undefined)}
        {...webDataAttr({ appField: "true" })}
        style={[
          styles.inputContainer,
          {
            borderRadius,
            borderColor,
            borderWidth,
            backgroundColor: colors.surfaceContainerLow,
            opacity: enabled ? 1 : 0.6,
          },
        ]}
      >
        <Animated.View
          pointerEvents="none"
          {...webDataAttr({ appLabel: "true" })}
          style={[
            styles.floatingLabelWrapper,
            {
              top: animatedLabelTop,
              left: animatedLabelLeft,
            },
          ]}
        >
          <Animated.View
            {...webDataAttr({ appCutout: "true" })}
            style={[
              styles.borderCutout,
              {
                opacity: floatAnim,
                backgroundColor: labelBackgroundColor ?? colors.surface,
              },
            ]}
          />
          <Animated.Text
            numberOfLines={1}
            {...webDataAttr({ appLabelText: "true" })}
            style={[
              styles.floatingLabelText,
              {
                fontFamily: typography.bodyLarge.fontFamily,
                fontSize: animatedLabelFontSize,
                fontWeight: isFloated ? "500" : "400",
                color: labelColor,
              },
            ]}
          >
            {label}
          </Animated.Text>
        </Animated.View>

        {prefixIcon ? (
          <View style={styles.prefix}>
            <AppIcon
              name={prefixIcon}
              size={20}
              color={
                showError
                  ? colors.error
                  : isFocused
                    ? accentColor
                    : colors.onSurfaceVariant
              }
            />
          </View>
        ) : null}
        <TextInput
          ref={inputRef}
          value={currentValue}
          onChangeText={handleChangeText}
          placeholder={isFocused && hintText ? hintText : undefined}
          placeholderTextColor={colors.onSurfaceVariant}
          secureTextEntry={isObscured}
          editable={enabled}
          multiline={isMultiline}
          numberOfLines={isMultiline ? numberOfLines : 1}
          maxLength={hasCount ? undefined : maxLength}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          autoComplete={autoComplete}
          autoCapitalize={autoCapitalize ?? (obscureText ? "none" : undefined)}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor={accentColor}
          accessibilityState={{ disabled: !enabled }}
          accessibilityHint={errorText || hintText || undefined}
          {...webInput.props}
          {...testProps(testID, accessibilityLabel ?? label)}
          style={[
            typography.bodyLarge,
            styles.input,
            { color: colors.onSurface },
            webInput.style as never,
            isMultiline ? styles.multilineInput : styles.singleLineInput,
          ]}
        />
        {effectiveSuffix ? (
          <View style={styles.suffix}>{effectiveSuffix}</View>
        ) : null}
      </View>
      {hasError || hasCount ? (
        <View
          style={[
            styles.footerRow,
            hasCount ? styles.footerRowBetween : undefined,
          ]}
        >
          {hasError && errorText ? (
            <AppInputError
              text={errorText}
              testID={testID ? `${testID}_error` : undefined}
              style={hasCount ? styles.errorRowFlex : undefined}
            />
          ) : hasCount ? (
            <View style={styles.errorSpacer} />
          ) : null}
          {hasCount ? (
            <View
              accessible
              accessibilityLabel={`${charCount} of ${maxLength} characters`}
              accessibilityLiveRegion={
                overLimit && Platform.OS === "android" ? "polite" : undefined
              }
              style={styles.countWrap}
            >
              <AppText
                variant="bodySmall"
                weight={overLimit ? "bold" : "regular"}
                color={overLimit ? "error" : "onSurfaceVariant"}
                style={styles.countText}
              >
                {`${charCount}/${maxLength}`}
              </AppText>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  inputContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    paddingHorizontal: 14,
    overflow: "visible",
  },
  floatingLabelWrapper: {
    position: "absolute",
    paddingHorizontal: 4,
    zIndex: 2,
  },
  borderCutout: {
    position: "absolute",
    top: 7,
    left: 0,
    right: 0,
    height: 5,
  },
  floatingLabelText: {
    lineHeight: 18,
  },
  prefix: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    outlineStyle: "none" as never,
  },
  singleLineInput: {
    height: 50,
    lineHeight: undefined,
    paddingVertical: 0,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  multilineInput: {
    minHeight: 96,
    paddingVertical: 12,
    textAlignVertical: "top",
  },
  suffix: {
    marginLeft: 8,
  },
  toggleButton: {
    padding: 4,
  },
  footerRow: {
    marginTop: 4,
    paddingHorizontal: 4,
  },
  footerRowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  errorRowFlex: {
    flex: 1,
  },
  errorSpacer: {
    flex: 1,
  },
  countWrap: {
    flexShrink: 0,
  },
  countText: {
    fontSize: 13,
    lineHeight: 18,
    fontVariant: ["tabular-nums"],
  },
});
