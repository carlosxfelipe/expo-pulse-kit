import {
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppButton, AppIconButton } from "@/components/controls";
import { AppText } from "@/components/display";
import { viewTestProps } from "@/constants/test-ids";
import { useAppTheme, withAlpha } from "@/theme";

export interface AppDialogProps {
  visible: boolean;
  title: string;
  body?: string;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  onDismiss?: () => void;
  showClose?: boolean;
  closeLabel?: string;
  maxWidth?: number;
  horizontalButtons?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

type AppDialogCardProps = Omit<AppDialogProps, "visible">;

/**
 * Shared centered modal surface rendered inside native `<Modal>` or web `SheetPortal`.
 * Ported from blood-route-kit's `dialog`.
 */
export function AppDialogCard({
  title,
  body,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  onDismiss,
  showClose = false,
  closeLabel = "Close",
  maxWidth = 360,
  horizontalButtons = true,
  style,
  testID,
}: AppDialogCardProps) {
  const { colors, radius } = useAppTheme();

  return (
    <Pressable
      onPress={(event) => event.stopPropagation()}
      accessibilityViewIsModal
      {...viewTestProps(testID)}
      style={[
        styles.card,
        {
          maxWidth,
          borderRadius: radius.xl,
          backgroundColor: colors.surfaceContainerLow,
          borderColor: withAlpha(colors.onSurface, 0.08),
        },
        Platform.OS === "ios" && { shadowColor: colors.shadow },
        style,
      ]}
    >
      <View style={styles.header}>
        <AppText variant="titleLarge" weight="semiBold" style={styles.title}>
          {title}
        </AppText>
        {showClose && onDismiss ? (
          <AppIconButton
            name="x"
            size={20}
            accessibilityLabel={closeLabel}
            onPress={onDismiss}
            style={styles.closeBtn}
            testID={testID ? `${testID}_close` : undefined}
          />
        ) : null}
      </View>

      {body ? (
        <AppText variant="bodyMedium" color="muted">
          {body}
        </AppText>
      ) : null}

      <View
        style={[
          styles.actionsBase,
          horizontalButtons ? styles.actionsRow : styles.actionsCol,
        ]}
      >
        {secondaryLabel && onSecondary ? (
          <AppButton
            label={secondaryLabel}
            variant="outlined"
            height={40}
            flex={horizontalButtons ? 1 : undefined}
            onPress={onSecondary}
            testID={testID ? `${testID}_secondary` : undefined}
          />
        ) : null}
        <AppButton
          label={primaryLabel}
          variant="filled"
          height={40}
          flex={horizontalButtons ? 1 : undefined}
          onPress={onPrimary}
          testID={testID ? `${testID}_primary` : undefined}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    padding: 20,
    gap: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  title: {
    flex: 1,
  },
  closeBtn: {
    width: 36,
    height: 36,
    marginRight: -6,
  },
  actionsBase: {
    marginTop: 8,
    gap: 10,
  },
  actionsRow: {
    flexDirection: "row",
  },
  actionsCol: {
    flexDirection: "column-reverse",
  },
});
