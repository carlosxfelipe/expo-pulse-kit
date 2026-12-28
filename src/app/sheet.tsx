import { Redirect, Stack, router } from "expo-router";
import { useEffect, useSyncExternalStore } from "react";
import { Platform, StyleSheet, View } from "react-native";

import {
  SheetHeader,
  SheetScrollBody,
  useResolvedSheetPalette,
} from "@/components/layout/sheet-content";
import {
  getActiveSheetSnapshot,
  handleSheetRouteUnmount,
  markSheetRouteMounted,
  shouldDismissOnSheetMount,
  subscribeSheetStore,
} from "@/components/layout/sheet-store";
import { viewTestProps } from "@/constants/test-ids";

export default function NativeBottomSheetRoute() {
  const entry = useSyncExternalStore(
    subscribeSheetStore,
    getActiveSheetSnapshot,
    getActiveSheetSnapshot,
  );
  const { ink, panelBg, pillBg } = useResolvedSheetPalette(entry?.dark);

  useEffect(() => {
    markSheetRouteMounted();
    if (shouldDismissOnSheetMount() && router.canDismiss()) {
      router.dismiss();
    }
    return () => {
      handleSheetRouteUnmount();
    };
  }, []);

  if (Platform.OS === "web" || !entry) {
    return <Redirect href="/" />;
  }

  const isIos = Platform.OS === "ios";
  const detents = entry.half ? (isIos ? [0.5, 1] : [0.5, 0.93]) : [1];

  return (
    <View
      {...viewTestProps(entry.testID)}
      style={[styles.container, { backgroundColor: panelBg }, entry.style]}
    >
      <Stack.Screen
        options={{
          presentation: "formSheet",
          headerShown: false,
          sheetAllowedDetents: detents,
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: entry.grabber,
          sheetCornerRadius: isIos ? -1 : 28,
          contentStyle: { backgroundColor: panelBg },
        }}
      />

      <SheetHeader
        title={entry.title}
        closeLabel={entry.closeLabel}
        ink={ink}
        pillBg={pillBg}
        paddingTop={28}
        onClose={entry.onClose}
        closeButtonTestID={entry.closeButtonTestID}
      />

      <SheetScrollBody>{entry.children}</SheetScrollBody>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
