import { type ReactNode, useEffect, useMemo, useState } from "react";
import {
  type EdgeInsets,
  SafeAreaCornerAdaptedInsetsContext,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { useThemeMode } from "@/theme";

const DESKTOP_PHONE_INSETS: EdgeInsets = {
  top: 59,
  right: 0,
  bottom: 34,
  left: 0,
};

const DESKTOP_TABLET_INSETS: EdgeInsets = {
  top: 24,
  right: 0,
  bottom: 20,
  left: 0,
};

function useMediaQuery(query: string): boolean {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia(query);
    const update = () => setCompact(mediaQuery.matches);
    update();

    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [query]);

  return compact;
}

export function WebPhoneFrame({ children }: { children: ReactNode }) {
  const { resolvedScheme } = useThemeMode();

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    document.documentElement.dataset.theme = resolvedScheme;
  }, [resolvedScheme]);

  return (
    <div id="epk-stage">
      <div id="phone">
        <div id="app">{children}</div>
      </div>
    </div>
  );
}

export function WebPhoneInsets({ children }: { children: ReactNode }) {
  const parentInsets = useSafeAreaInsets();
  const isCompactViewport = useMediaQuery("(max-width: 500px)");
  const isTabletViewport = useMediaQuery("(min-width: 1200px) and (min-height: 700px)");

  const insets = isCompactViewport
    ? parentInsets
    : isTabletViewport
      ? DESKTOP_TABLET_INSETS
      : DESKTOP_PHONE_INSETS;
  const cornerInsets = useMemo(
    () => ({ vertical: insets, horizontal: insets }),
    [insets],
  );

  return (
    <SafeAreaInsetsContext.Provider value={insets}>
      <SafeAreaCornerAdaptedInsetsContext.Provider value={cornerInsets}>
        {children}
      </SafeAreaCornerAdaptedInsetsContext.Provider>
    </SafeAreaInsetsContext.Provider>
  );
}
