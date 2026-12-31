import { mixHex, withAlpha } from "./color-utils";
import {
  type AppColorScheme,
  type AppThemeData,
  type AppThemePair,
  createThemeData,
} from "./theme-types";

// Centralized blue color palette and theme helpers

export const BLUE = "#1565C0";
export const BLUE_BRIGHT = "#42A5F5";

// Text and surface colors
export const INK_LIGHT = "#090F16";
export const INK_DARK = "#F1F4F7";

export const PAPER_LIGHT = "#F3F4F6";
export const PAPER_DARK = "#0B0D10";

export const SURFACE_LOW_LIGHT = "#FFFFFF";
export const SURFACE_LOW_DARK = "#14181C";

export const SURFACE_HIGH_LIGHT = "#E3E5E8";
export const SURFACE_HIGH_DARK = "#20252B";

export const ERROR_LIGHT = "#C62828";
export const ERROR_DARK = "#FF8A80";

export const SUCCESS_LIGHT = "#1B6B45";
export const SUCCESS_BG_LIGHT = "#E0F2E9";
export const SUCCESS_DARK = "#81DDAA";
export const SUCCESS_BG_DARK = "#153526";

export const WARNING_LIGHT = "#805600";
export const WARNING_BG_LIGHT = "#FFF3D6";
export const WARNING_DARK = "#FFD166";
export const WARNING_BG_DARK = "#382C10";

// Button variant and state colors
export const BUTTON_DISABLED_BG_LIGHT = "#D6D9DD";
export const BUTTON_DISABLED_BG_DARK = "#22272C";

export const BUTTON_TONAL_BG_LIGHT = "#E3EDF9";
export const BUTTON_TONAL_BG_DARK = "#152538";

export const BUTTON_TONAL_FG_LIGHT = "#0D4D91";
export const BUTTON_TONAL_FG_DARK = "#90CAF9";

// Switch track and outline colors
export const SWITCH_TRACK_OFF_LIGHT = "#E3E5E8";
export const SWITCH_TRACK_OFF_DARK = "#292F36";

export const SWITCH_OUTLINE_LIGHT = "#92989E";
export const SWITCH_OUTLINE_DARK = "#6B727A";

// Blue simulation palette
export const CHAMBER_BG_LIGHT = "#082B50";
export const CHAMBER_BG_DARK = "#041426";

export const CHAMBER_GRADIENT_LIGHT = "#104B82";
export const CHAMBER_GRADIENT_DARK = "#0A3158";

export const CHAMBER_ACCENT = "#42A5F5";

export const AURA_OUTER_COLOR = "#2196F3";
export const AURA_INNER_COLOR = "#42A5F5";

export const CELL_BG_COLOR = "#1976D2";
export const CELL_DEEP_COLOR = "#0D47A1";
export const CELL_HIGHLIGHT_COLOR = "#90CAF9";
export const CELL_DIMPLE_COLOR = "#082B50";

export const DROP_BG_COLOR = "#29B6F6";
export const DROP_DEEP_COLOR = "#0277BD";
export const DROP_BORDER_COLOR = "#81D4FA";

export const WAVE_BACK_GRADIENT = "#1565C0";
export const WAVE_FRONT_GRADIENT = "#2196F3";
export const WAVE_FRONT_BORDER = "#90CAF9";

export const HUD_PAUSED_DOT = "#8B96A3";
export const HUD_LIVE_TEXT = "#90CAF9";

/** The text color for the given dark mode flag. */
export function inkFor(dark: boolean): string {
  return dark ? INK_DARK : INK_LIGHT;
}

/** The page color for the given dark mode flag. */
export function paperFor(dark: boolean): string {
  return dark ? PAPER_DARK : PAPER_LIGHT;
}

/** The elevated card color for the given dark mode flag. */
export function surfaceLowFor(dark: boolean): string {
  return dark ? SURFACE_LOW_DARK : SURFACE_LOW_LIGHT;
}

/** The secondary surface color for avatars and unselected chips. */
export function surfaceHighFor(dark: boolean): string {
  return dark ? SURFACE_HIGH_DARK : SURFACE_HIGH_LIGHT;
}

/** The error color for the given dark mode flag. */
export function errorFor(dark: boolean): string {
  return dark ? ERROR_DARK : ERROR_LIGHT;
}

const animationColors = {
  chamberAccent: CHAMBER_ACCENT,
  auraOuterColor: AURA_OUTER_COLOR,
  auraInnerColor: AURA_INNER_COLOR,
  cellBgColor: CELL_BG_COLOR,
  cellDeepColor: CELL_DEEP_COLOR,
  cellHighlightColor: CELL_HIGHLIGHT_COLOR,
  cellDimpleColor: CELL_DIMPLE_COLOR,
  dropBgColor: DROP_BG_COLOR,
  dropDeepColor: DROP_DEEP_COLOR,
  dropBorderColor: DROP_BORDER_COLOR,
  waveBackGradient: WAVE_BACK_GRADIENT,
  waveFrontGradient: WAVE_FRONT_GRADIENT,
  waveFrontBorder: WAVE_FRONT_BORDER,
  hudPausedDot: HUD_PAUSED_DOT,
  hudLiveText: HUD_LIVE_TEXT,
};

const lightColors: AppColorScheme = {
  // Primary & accent
  primary: BLUE,
  onPrimary: "#FFFFFF",
  accent: BLUE,
  inversePrimary: BLUE_BRIGHT,

  // Text & surfaces
  onSurface: INK_LIGHT,
  onSurfaceVariant: "#4D545C",
  surface: PAPER_LIGHT,
  surfaceContainerLowest: SURFACE_LOW_LIGHT,
  surfaceContainerLow: SURFACE_LOW_LIGHT,
  surfaceContainer: "#EAECEF",
  surfaceContainerHigh: SURFACE_HIGH_LIGHT,
  surfaceContainerHighest: BUTTON_DISABLED_BG_LIGHT,
  inverseSurface: SURFACE_HIGH_DARK,
  onInverseSurface: INK_DARK,

  // Semantic status
  error: ERROR_LIGHT,
  onError: "#FFFFFF",
  errorContainer: mixHex(SURFACE_LOW_LIGHT, ERROR_LIGHT, 0.1),
  onErrorContainer: ERROR_LIGHT,
  success: SUCCESS_LIGHT,
  successContainer: SUCCESS_BG_LIGHT,
  warning: WARNING_LIGHT,
  warningContainer: WARNING_BG_LIGHT,
  online: "#2E7D32",

  // Button variant and state colors
  buttonDisabled: BUTTON_DISABLED_BG_LIGHT,
  primaryContainer: BUTTON_TONAL_BG_LIGHT,
  onPrimaryContainer: BUTTON_TONAL_FG_LIGHT,
  secondaryContainer: BUTTON_TONAL_BG_LIGHT,
  onSecondaryContainer: BUTTON_TONAL_FG_LIGHT,

  // Switch colors
  switchTrackOff: SWITCH_TRACK_OFF_LIGHT,
  outline: SWITCH_OUTLINE_LIGHT,
  outlineVariant: "#CCD0D5",

  // Supporting roles & overlays
  secondary: "#4A6A8F",
  onSecondary: "#FFFFFF",
  tertiary: "#566577",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#D9EBFF",
  onTertiaryContainer: "#15202C",
  scrim: "#000000",
  sheetScrim: withAlpha("#000000", 0.24),
  shadow: "#000000",
  chamberBg: CHAMBER_BG_LIGHT,
  chamberGradient: CHAMBER_GRADIENT_LIGHT,
  chamberBorder: withAlpha(CHAMBER_ACCENT, 0.3),
  ...animationColors,
};

const darkColors: AppColorScheme = {
  // Primary & accent
  primary: BLUE,
  onPrimary: "#FFFFFF",
  accent: BLUE_BRIGHT,
  inversePrimary: BLUE_BRIGHT,

  // Text & surfaces
  onSurface: INK_DARK,
  onSurfaceVariant: "#9AA1A8",
  surface: PAPER_DARK,
  surfaceContainerLowest: "#07090B",
  surfaceContainerLow: SURFACE_LOW_DARK,
  surfaceContainer: "#191E23",
  surfaceContainerHigh: SURFACE_HIGH_DARK,
  surfaceContainerHighest: SWITCH_TRACK_OFF_DARK,
  inverseSurface: INK_DARK,
  onInverseSurface: INK_LIGHT,

  // Semantic status
  error: ERROR_DARK,
  onError: INK_LIGHT,
  errorContainer: mixHex(SURFACE_LOW_DARK, ERROR_DARK, 0.1),
  onErrorContainer: ERROR_DARK,
  success: SUCCESS_DARK,
  successContainer: SUCCESS_BG_DARK,
  warning: WARNING_DARK,
  warningContainer: WARNING_BG_DARK,
  online: "#4CAF50",

  // Button variant and state colors
  buttonDisabled: BUTTON_DISABLED_BG_DARK,
  primaryContainer: BUTTON_TONAL_BG_DARK,
  onPrimaryContainer: BUTTON_TONAL_FG_DARK,
  secondaryContainer: BUTTON_TONAL_BG_DARK,
  onSecondaryContainer: BUTTON_TONAL_FG_DARK,

  // Switch colors
  switchTrackOff: SWITCH_TRACK_OFF_DARK,
  outline: SWITCH_OUTLINE_DARK,
  outlineVariant: "#262C33",

  // Supporting roles & overlays
  secondary: BUTTON_TONAL_FG_DARK,
  onSecondary: "#08284D",
  tertiary: "#BCC9D7",
  onTertiary: "#28303A",
  tertiaryContainer: "#3D4752",
  onTertiaryContainer: "#D8E5F4",
  scrim: "#000000",
  sheetScrim: withAlpha("#000000", 0.45),
  shadow: "#000000",
  chamberBg: CHAMBER_BG_DARK,
  chamberGradient: CHAMBER_GRADIENT_DARK,
  chamberBorder: withAlpha(CHAMBER_ACCENT, 0.22),
  ...animationColors,
};

export const BlueLightTheme: AppThemeData = createThemeData({
  isDark: false,
  seedColor: BLUE,
  colors: lightColors,
});

export const BlueDarkTheme: AppThemeData = createThemeData({
  isDark: true,
  seedColor: BLUE,
  colors: darkColors,
});

export const BlueTheme: AppThemePair = {
  light: BlueLightTheme,
  dark: BlueDarkTheme,
};
