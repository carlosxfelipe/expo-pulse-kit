import {
  Platform,
  Pressable,
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { AppButton } from "@/components/controls";
import { AppIcon, AppText } from "@/components/display";
import { testProps, viewTestProps } from "@/constants/test-ids";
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
  dismissOnBackdrop?: boolean;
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
  const { isDark, colors } = useAppTheme();
  const ink = colors.onSurface;
  const muted = withAlpha(ink, 0.6);
  const borderColor = withAlpha(ink, Platform.OS === "web" ? 0.14 : 0.1);
  const webCloseCursor: ViewStyle["cursor"] =
    Platform.OS === "web" ? "pointer" : undefined;

  return (
    <Pressable
      onPress={(event) => event.stopPropagation()}
      accessibilityViewIsModal
      {...viewTestProps(testID)}
      style={[
        styles.card,
        {
          maxWidth,
          backgroundColor: colors.surfaceContainerLow,
          borderColor,
          shadowOpacity: isDark ? 0.45 : 0.16,
        },
        Platform.OS === "ios" && { shadowColor: colors.shadow },
        style,
      ]}
    >
      {showClose ? (
        <>
          <View style={styles.header}>
            <AppText
              variant="titleLarge"
              weight="semiBold"
              color={ink}
              accessibilityRole="header"
              style={[styles.title, styles.titleFlex]}
            >
              {title}
            </AppText>
            {onDismiss ? (
              <Pressable
                onPress={onDismiss}
                accessibilityRole="button"
                {...testProps(
                  testID ? `${testID}_close` : undefined,
                  closeLabel,
                )}
                style={({ pressed }) => [
                  styles.closeHit,
                  webCloseCursor ? { cursor: webCloseCursor } : undefined,
                  pressed && styles.closePressed,
                ]}
              >
                <View
                  style={[
                    styles.closePill,
                    { backgroundColor: colors.surfaceContainerHigh },
                  ]}
                >
                  <AppIcon name="x" size={18} color={ink} />
                </View>
              </Pressable>
            ) : null}
          </View>
          {body ? (
            <ScrollView
              bounces={false}
              style={styles.wordsScroll}
              contentContainerStyle={styles.wordsContent}
            >
              <AppText variant="bodyMedium" color={muted} style={styles.body}>
                {body}
              </AppText>
            </ScrollView>
          ) : null}
        </>
      ) : (
        <ScrollView
          bounces={false}
          style={styles.wordsScroll}
          contentContainerStyle={styles.wordsContent}
        >
          <AppText
            variant="titleLarge"
            weight="semiBold"
            color={ink}
            accessibilityRole="header"
            style={styles.title}
          >
            {title}
          </AppText>
          {body ? (
            <AppText variant="bodyMedium" color={muted} style={styles.body}>
              {body}
            </AppText>
          ) : null}
        </ScrollView>
      )}

      <View
        style={[
          styles.actionsBase,
          horizontalButtons ? styles.actionsRow : styles.actionsCol,
        ]}
      >
        {secondaryLabel && onSecondary ? (
          <AppButton
            label={secondaryLabel}
            variant="tonal"
            height={44}
            flex={horizontalButtons ? 1 : undefined}
            onPress={onSecondary}
            testID={testID ? `${testID}_secondary` : undefined}
          />
        ) : null}
        <AppButton
          label={primaryLabel}
          variant="filled"
          height={44}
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
    flexShrink: 1,
    padding: 24,
    gap: 20,
    borderRadius: 28,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 32,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
  },
  titleFlex: {
    flex: 1,
  },
  closeHit: {
    justifyContent: "center",
    alignItems: "center",
    minWidth: 48,
    minHeight: 48,
    marginVertical: -6,
    marginRight: -6,
  },
  closePressed: {
    opacity: 0.7,
  },
  closePill: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  wordsScroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  wordsContent: {
    gap: 8,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
  actionsBase: {
    gap: 10,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  actionsCol: {
    flexDirection: "column-reverse",
  },
});
