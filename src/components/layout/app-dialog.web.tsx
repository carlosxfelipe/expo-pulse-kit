import { Pressable, StyleSheet } from "react-native";

import { useAppTheme } from "@/theme";

import { SheetPortal } from "./app-bottom-sheet-portal.web";
import { AppDialogCard, type AppDialogProps } from "./app-dialog-card";

export type { AppDialogProps };

/**
 * Web centered modal dialog portaled into `#app` (`WebPhoneFrame`) with Escape handling.
 * Ported from blood-route-kit's `dialog`.
 */
export function AppDialog({
  visible,
  onDismiss,
  ...rest
}: AppDialogProps) {
  const { colors } = useAppTheme();

  return (
    <SheetPortal visible={visible} onRequestClose={onDismiss ?? (() => {})}>
      <Pressable
        onPress={onDismiss}
        style={[styles.backdrop, { backgroundColor: colors.sheetScrim }]}
      >
        <AppDialogCard onDismiss={onDismiss} {...rest} />
      </Pressable>
    </SheetPortal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    zIndex: 40,
  },
});
