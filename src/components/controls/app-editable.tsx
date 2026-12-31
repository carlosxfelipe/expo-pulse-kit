import { useEffect, useRef, useState } from "react";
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
import { AppInputError } from "./app-input-note";
import { ensureWebAutofillStyle, getWebInputProps } from "./web-autofill";

/** Persistent and in-progress draft text for `AppEditable`. */
export interface AppEditValue {
  text: string;
  draft: string | null;
}

export interface AppEditableProps {
  label: string;
  value: AppEditValue;
  onChange: (next: AppEditValue) => void;
  error?: string;
  showIcon?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function commitEdit(draft: string): AppEditValue {
  return { text: draft.trim(), draft: null };
}

/**
 * Inline editable text that blends into the page until focused, committing on
 * submit or blur with undo support. Ported from blood-route-kit's `editable`.
 */
export function AppEditable({
  label,
  value,
  onChange,
  error,
  showIcon = true,
  disabled = false,
  style,
  testID,
}: AppEditableProps) {
  const { colors, typography } = useAppTheme();
  const [focused, setFocused] = useState(false);
  const undoingRef = useRef(false);
  const focusedRef = useRef(false);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestValueRef = useRef(value);
  latestValueRef.current = value;

  useEffect(() => {
    ensureWebAutofillStyle();
    return () => {
      if (undoTimerRef.current) {
        clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const hasError = Boolean(error && error.length > 0);
  const live = !disabled && focused;
  const shown = value.draft !== null ? value.draft : value.text;
  const bg = live ? colors.surfaceContainerLow : "transparent";
  const webInput = getWebInputProps(bg, disabled ? muted : ink);

  const borderWidth = live ? 1.5 : hasError && !disabled ? 1 : 0;
  const borderColor =
    hasError && !disabled ? colors.error : live ? colors.accent : "transparent";

  const isMultiline = Platform.OS === "android";

  const commitIfDraft = () => {
    const current = latestValueRef.current;
    if (!disabled && current.draft !== null) {
      onChange(commitEdit(current.draft));
    }
  };

  return (
    <View
      {...viewTestProps(testID ? `${testID}_wrapper` : undefined)}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      <View style={styles.line}>
        <View
          pointerEvents="none"
          style={[
            styles.rim,
            {
              backgroundColor: bg,
              borderWidth,
              borderColor,
            },
          ]}
        />
        <TextInput
          value={shown}
          onChangeText={(nextDraft) =>
            onChange({ text: value.text, draft: nextDraft })
          }
          editable={!disabled}
          multiline={isMultiline}
          returnKeyType="done"
          blurOnSubmit
          selectionColor={colors.accent}
          onFocus={() => {
            focusedRef.current = true;
            undoingRef.current = false;
            if (undoTimerRef.current) {
              clearTimeout(undoTimerRef.current);
              undoTimerRef.current = null;
            }
            setFocused(true);
          }}
          onBlur={() => {
            focusedRef.current = false;
            setFocused(false);
            if (undoingRef.current) {
              return;
            }
            commitIfDraft();
          }}
          onSubmitEditing={commitIfDraft}
          accessibilityState={{ disabled }}
          accessibilityHint={hasError ? error : undefined}
          {...webInput.props}
          {...testProps(testID, label)}
          style={[
            styles.input,
            {
              fontFamily: typography.bodyLarge.fontFamily,
              color: disabled ? muted : ink,
            },
            isMultiline ? styles.multilineInput : styles.singleLineInput,
            webInput.style as never,
          ]}
        />
        {!disabled ? (
          value.draft !== null && value.draft !== value.text ? (
            <AppIconButton
              name="x"
              size={18}
              color={muted}
              accessibilityLabel={`Undo, ${label}`}
              onPressIn={() => {
                undoingRef.current = true;
                if (undoTimerRef.current) {
                  clearTimeout(undoTimerRef.current);
                  undoTimerRef.current = null;
                }
              }}
              onPressOut={() => {
                if (undoingRef.current) {
                  undoTimerRef.current = setTimeout(() => {
                    undoTimerRef.current = null;
                    if (undoingRef.current) {
                      undoingRef.current = false;
                      if (!focusedRef.current) {
                        commitIfDraft();
                      }
                    }
                  }, 50);
                }
              }}
              onPress={() => {
                if (undoTimerRef.current) {
                  clearTimeout(undoTimerRef.current);
                  undoTimerRef.current = null;
                }
                undoingRef.current = false;
                onChange({ text: value.text, draft: null });
              }}
              testID={testID ? `${testID}_undo` : undefined}
            />
          ) : !live && showIcon ? (
            <View pointerEvents="none" style={styles.editIcon}>
              <AppIcon name="pencil" size={16} color={muted} />
            </View>
          ) : null
        ) : null}
      </View>

      {hasError && error ? (
        <View style={styles.noteWrap}>
          <AppInputError text={error} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  disabled: {
    opacity: 0.6,
  },
  line: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  rim: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 12,
    fontSize: 16,
    zIndex: 1,
    outlineStyle: "none" as never,
  },
  singleLineInput: {
    height: 48,
    paddingVertical: 0,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  multilineInput: {
    minHeight: 48,
    paddingVertical: 12,
  },
  editIcon: {
    paddingRight: 12,
    zIndex: 1,
  },
  noteWrap: {
    paddingHorizontal: 12,
  },
});
