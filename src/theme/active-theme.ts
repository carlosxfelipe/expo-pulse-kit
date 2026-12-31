import { BloodTheme } from "./blood-theme";
import { BlueTheme } from "./blue-theme";
import { PurpleTheme } from "./purple-theme";
import type { AppThemePair } from "./theme-types";

export type ThemeName = "blood" | "blue" | "purple";

export const THEMES: Record<ThemeName, AppThemePair> = {
  blood: BloodTheme,
  blue: BlueTheme,
  purple: PurpleTheme,
};

export const THEME_NAME_LABELS: Record<ThemeName, string> = {
  blood: "Blood",
  blue: "Blue",
  purple: "Purple",
};

/** Default theme used at startup and by standalone helpers like `tone()`. */
export const DEFAULT_THEME_NAME: ThemeName = "blood";

export const ActiveTheme: AppThemePair = THEMES[DEFAULT_THEME_NAME];
