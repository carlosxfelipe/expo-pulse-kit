import * as SystemUI from "expo-system-ui";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Appearance, Platform, useColorScheme } from "react-native";

import { DEFAULT_THEME_NAME, THEMES, type ThemeName } from "./active-theme";
import type { AppThemeData } from "./theme-types";

export type ThemeMode = "light" | "dark" | "system";

export const THEME_MODE_LABELS: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

interface ThemeContextValue {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
  resolvedScheme: "light" | "dark";
  isDark: boolean;
  theme: AppThemeData;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [themeName, setThemeName] = useState<ThemeName>(DEFAULT_THEME_NAME);
  // Defer system color scheme on web until after hydration so SSR and initial client HTML match.
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== "web");

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const effectiveSystemScheme = hasHydrated ? systemColorScheme : "light";
    const resolvedScheme: "light" | "dark" =
      themeMode === "system"
        ? effectiveSystemScheme === "dark"
          ? "dark"
          : "light"
        : themeMode;
    const isDark = resolvedScheme === "dark";
    const themePair = THEMES[themeName];
    const theme = isDark ? themePair.dark : themePair.light;

    return {
      themeMode,
      setThemeMode,
      themeName,
      setThemeName,
      resolvedScheme,
      isDark,
      theme,
    };
  }, [hasHydrated, systemColorScheme, themeMode, themeName]);

  useEffect(() => {
    if (Platform.OS !== "web") {
      Appearance.setColorScheme(themeMode === "system" ? "auto" : themeMode);
    }
    SystemUI.setBackgroundColorAsync(value.theme.colors.surface).catch(
      () => {},
    );
  }, [themeMode, value.theme.colors.surface]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeMode must be used within an AppThemeProvider");
  }
  return {
    themeMode: context.themeMode,
    setThemeMode: context.setThemeMode,
    themeName: context.themeName,
    setThemeName: context.setThemeName,
    resolvedScheme: context.resolvedScheme,
    isDark: context.isDark,
  };
}

export function useAppTheme(): AppThemeData {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used within an AppThemeProvider");
  }
  return context.theme;
}
