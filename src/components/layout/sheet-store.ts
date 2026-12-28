import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

export interface NativeSheetEntry {
  id: number;
  title: string;
  half: boolean;
  grabber: boolean;
  closeLabel: string;
  dark?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  closeButtonTestID?: string;
  onClose: () => void;
}

let nextSheetId = 1;
let activeEntry: NativeSheetEntry | null = null;
let routeMounted = false;
let pushInFlight = false;
let dismissRequestedByOwner = false;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

export function allocateSheetId(): number {
  return nextSheetId++;
}

export function subscribeSheetStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getActiveSheetSnapshot(): NativeSheetEntry | null {
  return activeEntry;
}

export function presentOrUpdateNativeSheet(entry: NativeSheetEntry): boolean {
  activeEntry = entry;
  dismissRequestedByOwner = false;
  emitChange();

  if (!routeMounted && !pushInFlight) {
    pushInFlight = true;
    return true;
  }

  return false;
}

export function isActiveSheetOwner(id: number): boolean {
  return activeEntry?.id === id;
}

export function requestOwnerDismiss(id: number): boolean {
  if (activeEntry?.id !== id) {
    return false;
  }
  dismissRequestedByOwner = true;
  return routeMounted;
}

export function shouldDismissOnSheetMount(): boolean {
  return dismissRequestedByOwner || activeEntry === null;
}

export function markSheetRouteMounted(): void {
  routeMounted = true;
  pushInFlight = false;
}

export function handleSheetRouteUnmount(): void {
  const closedEntry = activeEntry;
  const wasOwnerDismiss = dismissRequestedByOwner;

  activeEntry = null;
  routeMounted = false;
  pushInFlight = false;
  dismissRequestedByOwner = false;
  emitChange();

  if (!wasOwnerDismiss) {
    closedEntry?.onClose();
  }
}
