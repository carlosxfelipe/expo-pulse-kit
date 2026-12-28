import type { ReactNode } from "react";
import { Modal } from "react-native";

export interface SheetPortalProps {
  visible: boolean;
  onRequestClose: () => void;
  children: ReactNode;
}

export function SheetPortal({
  visible,
  onRequestClose,
  children,
}: SheetPortalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onRequestClose}
    >
      {children}
    </Modal>
  );
}
