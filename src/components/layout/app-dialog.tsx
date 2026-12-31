import { Modal, Pressable, StyleSheet } from "react-native";

import { useAppTheme } from "@/theme";

import { AppDialogCard, type AppDialogProps } from "./app-dialog-card";

export type { AppDialogProps };

/**
 * Centered modal dialog with scrim dismissal and native `Modal` presentation.
 * Ported from blood-route-kit's `dialog`.
 */
export function AppDialog({
  visible,
  onDismiss,
  ...rest
}: AppDialogProps) {
  const { colors } = useAppTheme();

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onDismiss}
      statusBarTranslucent
    >
      <Pressable
        onPress={onDismiss}
        style={[styles.backdrop, { backgroundColor: colors.sheetScrim }]}
      >
        <AppDialogCard onDismiss={onDismiss} {...rest} />
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
});
