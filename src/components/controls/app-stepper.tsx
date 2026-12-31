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

export interface AppStepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  decreaseLabel?: string;
  increaseLabel?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function StepButton({
  icon,
  accessibilityLabel,
  enabled,
  ink,
  onPress,
  testID,
}: {
  icon: AppIconName;
  accessibilityLabel: string;
  enabled: boolean;
  ink: string;
  onPress: () => void;
  testID?: string;
}) {
  const webCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? (enabled ? "pointer" : "not-allowed") : undefined;

  return (
    <Pressable
      onPress={onPress}
      disabled={!enabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !enabled }}
      {...testProps(testID, accessibilityLabel)}
      style={({ pressed }) => [
        styles.stepButton,
        webCursor ? { cursor: webCursor } : undefined,
        pressed && enabled && styles.stepPressed,
      ]}
    >
      <AppIcon
        name={icon}
        size={18}
        color={enabled ? ink : withAlpha(ink, 0.35)}
      />
    </Pressable>
  );
}

/**
 * Compact 40pt numeric stepper pill with 48pt vertical touch targets and
 * tabular value display. Ported from blood-route-kit's `stepper`.
 */
export function AppStepper({
  label,
  value,
  min,
  max,
  step = 1,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  disabled = false,
  onChange,
  style,
  testID,
}: AppStepperProps) {
  const { colors } = useAppTheme();
  const ink = colors.onSurface;
  const stepSize = Math.max(step, 1);
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && value < max;
  const nextDecrease = Math.max(min, value - stepSize);
  const nextIncrease = Math.min(max, value + stepSize);

  return (
    <View
      {...viewTestProps(testID)}
      style={[styles.row, disabled && styles.disabled, style]}
    >
      <AppText variant="bodyLarge" color={ink} style={styles.label}>
        {label}
      </AppText>
      <View
        style={[
          styles.control,
          { backgroundColor: colors.surfaceContainerHigh },
        ]}
      >
        <StepButton
          icon="minus"
          accessibilityLabel={`${decreaseLabel}, ${label}, ${value}`}
          enabled={canDecrease}
          ink={ink}
          onPress={() => onChange(nextDecrease)}
          testID={testID ? `${testID}_less` : undefined}
        />
        <AppText
          variant="bodyLarge"
          weight="semiBold"
          color={ink}
          accessibilityLiveRegion={
            Platform.OS === "android" ? "polite" : undefined
          }
          testID={testID ? `${testID}_value` : undefined}
          style={styles.value}
        >
          {String(value)}
        </AppText>
        <StepButton
          icon="plus"
          accessibilityLabel={`${increaseLabel}, ${label}, ${value}`}
          enabled={canIncrease}
          ink={ink}
          onPress={() => onChange(nextIncrease)}
          testID={testID ? `${testID}_more` : undefined}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 48,
    paddingVertical: 4,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  control: {
    flexDirection: "row",
    flexShrink: 0,
    alignItems: "center",
    height: 40,
    borderRadius: 20,
  },
  stepButton: {
    width: 40,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  stepPressed: {
    opacity: 0.6,
  },
  value: {
    minWidth: 30,
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
});
