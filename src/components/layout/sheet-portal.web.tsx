import { type ReactNode, type ReactPortal, useEffect } from "react";

export interface SheetPortalProps {
  visible: boolean;
  onRequestClose: () => void;
  children: ReactNode;
}

type ReactDomModule = {
  createPortal: (children: ReactNode, container: Element) => ReactPortal;
};

export function SheetPortal({
  visible,
  onRequestClose,
  children,
}: SheetPortalProps) {
  useEffect(() => {
    if (!visible || typeof window === "undefined") {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onRequestClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onRequestClose, visible]);

  if (!visible || typeof document === "undefined") {
    return null;
  }

  const target = document.getElementById("app") ?? document.body;
  const { createPortal } = require("react-dom") as ReactDomModule;
  return createPortal(children, target);
}
