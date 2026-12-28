import { type RelativePathString, router } from "expo-router";
import { type ReactNode, useEffect, useRef } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import {
  allocateSheetId,
  isActiveSheetOwner,
  presentOrUpdateNativeSheet,
  requestOwnerDismiss,
} from "./sheet-store";

export interface AppBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  half?: boolean;
  grabber?: boolean;
  closeLabel?: string;
  dark?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  closeButtonTestID?: string;
}

/**
 * Cross-platform bottom sheet ported from blood-route-kit's `bottom_sheet`:
 * on iOS and Android, presents the native Expo Router `formSheet` screen
 * (`RNSScreen` / `UISheetPresentationController` on iOS, Material bottom sheet
 * on Android); on Web, `app-bottom-sheet.web.tsx` renders an `#app`-portaled overlay.
 */
export function AppBottomSheet({
  visible,
  onClose,
  title,
  half = true,
  grabber = true,
  closeLabel = "Close",
  dark,
  children,
  style,
  testID,
  closeButtonTestID,
}: AppBottomSheetProps) {
  const sheetId = useRef<number | null>(null);
  if (sheetId.current === null) {
    sheetId.current = allocateSheetId();
  }
  const id = sheetId.current;

  useEffect(() => {
    if (visible) {
      const shouldPush = presentOrUpdateNativeSheet({
        id,
        title,
        half,
        grabber,
        closeLabel,
        dark,
        children,
        style,
        testID,
        closeButtonTestID,
        onClose,
      });

      if (shouldPush) {
        router.push("/sheet" as RelativePathString);
      }
      return;
    }

    if (requestOwnerDismiss(id) && router.canDismiss()) {
      router.dismiss();
    }
  }, [
    children,
    closeButtonTestID,
    closeLabel,
    dark,
    grabber,
    half,
    id,
    onClose,
    style,
    testID,
    title,
    visible,
  ]);

  useEffect(() => {
    return () => {
      if (
        isActiveSheetOwner(id) &&
        requestOwnerDismiss(id) &&
        router.canDismiss()
      ) {
        router.dismiss();
      }
    };
  }, [id]);

  return null;
}
