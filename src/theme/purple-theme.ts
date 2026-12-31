import { mixHex, withAlpha } from "./color-utils";
import {
  type AppColorScheme,
  type AppThemeData,
  type AppThemePair,
  createThemeData,
} from "./theme-types";

// Centralized purple palette for light and dark appearance.

export const PURPLE = "#7040B5";
export const PURPLE_BRIGHT = "#B58AE8";

// Text and surfaces
export const INK_LIGHT = "#17111F";
export const INK_DARK = "#F6F1FA";
export const PAPER_LIGHT = "#F3F4F6";
export const PAPER_DARK = "#100B0C";
export const SURFACE_LOW_LIGHT = "#FFFFFF";
export const SURFACE_LOW_DARK = "#1B1721";
export const SURFACE_HIGH_LIGHT = "#E7E4E9";
export const SURFACE_HIGH_DARK = "#29262D";
export const ERROR_LIGHT = "#B3263E";
export const ERROR_DARK = "#FF8FA3";
export const SUCCESS_LIGHT = "#216B45";
export const SUCCESS_BG_LIGHT = "#E1F2E8";
export const SUCCESS_DARK = "#82D8A4";
export const SUCCESS_BG_DARK = "#173526";
export const WARNING_LIGHT = "#805400";
export const WARNING_BG_LIGHT = "#FFF2D5";
export const WARNING_DARK = "#FFD166";
export const WARNING_BG_DARK = "#392D12";

// Button and switch colors
export const BUTTON_DISABLED_BG_LIGHT = "#DDD8E3";
export const BUTTON_DISABLED_BG_DARK = "#29242F";
export const BUTTON_TONAL_BG_LIGHT = "#EEE5F8";
export const BUTTON_TONAL_BG_DARK = "#30243E";
export const BUTTON_TONAL_FG_LIGHT = "#563087";
export const BUTTON_TONAL_FG_DARK = "#D4B7F4";
export const SWITCH_TRACK_OFF_LIGHT = "#E5DFEA";
export const SWITCH_TRACK_OFF_DARK = "#302A37";
export const SWITCH_OUTLINE_LIGHT = "#91869B";
export const SWITCH_OUTLINE_DARK = "#776C82";

// Purple simulation palette
export const CHAMBER_BG_LIGHT = "#29183F";
export const CHAMBER_BG_DARK = "#160E22";
export const CHAMBER_GRADIENT_LIGHT = "#503079";
export const CHAMBER_GRADIENT_DARK = "#392052";
export const CHAMBER_ACCENT = "#C49AF2";
export const AURA_OUTER_COLOR = "#A65BE0";
export const AURA_INNER_COLOR = "#CF8CFF";
export const CELL_BG_COLOR = "#9252CC";
export const CELL_DEEP_COLOR = "#542780";
export const CELL_HIGHLIGHT_COLOR = "#E0B9FF";
export const CELL_DIMPLE_COLOR = "#3D1B5E";
export const DROP_BG_COLOR = "#B76CF0";
export const DROP_DEEP_COLOR = "#692F9B";
export const DROP_BORDER_COLOR = "#E4C6FF";
export const WAVE_BACK_GRADIENT = "#7137A8";
export const WAVE_FRONT_GRADIENT = "#A34ED1";
export const WAVE_FRONT_BORDER = "#DCA8FF";
export const HUD_PAUSED_DOT = "#A99BB7";
export const HUD_LIVE_TEXT = "#E0B9FF";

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
  primary: PURPLE,
  onPrimary: "#FFFFFF",
  accent: PURPLE,
  inversePrimary: PURPLE_BRIGHT,

  // Text & surfaces
  onSurface: INK_LIGHT,
  onSurfaceVariant: "#5C5364",
  surface: PAPER_LIGHT,
  surfaceContainerLowest: SURFACE_LOW_LIGHT,
  surfaceContainerLow: SURFACE_LOW_LIGHT,
  surfaceContainer: "#EFEBF2",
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
  outlineVariant: "#D5CCD0",

  // Supporting roles & overlays
  secondary: BUTTON_TONAL_FG_LIGHT,
  onSecondary: "#FFFFFF",
  tertiary: "#665B70",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#E9DDF5",
  onTertiaryContainer: "#21172B",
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
  primary: PURPLE,
  onPrimary: "#FFFFFF",
  accent: PURPLE_BRIGHT,
  inversePrimary: PURPLE_BRIGHT,

  // Text & surfaces
  onSurface: INK_DARK,
  onSurfaceVariant: "#AAA0B3",
  surface: PAPER_DARK,
  surfaceContainerLowest: "#0B0910",
  surfaceContainerLow: SURFACE_LOW_DARK,
  surfaceContainer: "#211B28",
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
  outlineVariant: "#302B35",

  // Supporting roles & overlays
  secondary: BUTTON_TONAL_FG_DARK,
  onSecondary: "#21172B",
  tertiary: "#D4C7E0",
  onTertiary: "#30243E",
  tertiaryContainer: "#443652",
  onTertiaryContainer: "#F0E4FA",
  scrim: "#000000",
  sheetScrim: withAlpha("#000000", 0.45),
  shadow: "#000000",
  chamberBg: CHAMBER_BG_DARK,
  chamberGradient: CHAMBER_GRADIENT_DARK,
  chamberBorder: withAlpha(CHAMBER_ACCENT, 0.22),
  ...animationColors,
};

export const PurpleLightTheme: AppThemeData = createThemeData({
  isDark: false,
  seedColor: PURPLE,
  colors: lightColors,
});

export const PurpleDarkTheme: AppThemeData = createThemeData({
  isDark: true,
  seedColor: PURPLE,
  colors: darkColors,
});

export const PurpleTheme: AppThemePair = {
  light: PurpleLightTheme,
  dark: PurpleDarkTheme,
};
