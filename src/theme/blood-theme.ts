import {
  type AppColorScheme,
  type AppThemeData,
  type AppThemePair,
  createThemeData,
} from "./theme-types";

// Centralized color palette and theme helpers for light and dark mode
// (ported 1:1 from blood-route-kit/src/theme.blood).

export const BLOOD = "#C4122F";
export const BLOOD_BRIGHT = "#FF5C75";

// Text and surface colors
export const INK_LIGHT = "#16090C";
export const INK_DARK = "#F7F1F1";
export const PAPER_LIGHT = "#F3F4F6";
export const PAPER_DARK = "#100B0C";
export const SURFACE_LOW_LIGHT = "#FFFFFF";
export const SURFACE_LOW_DARK = "#1C1416";
export const SURFACE_HIGH_LIGHT = "#E8E3E5";
export const SURFACE_HIGH_DARK = "#2B2022";
export const ERROR_LIGHT = "#C23B1B";
export const ERROR_DARK = "#FF9A76";
export const SUCCESS_LIGHT = "#1B6B3A";
export const SUCCESS_BG_LIGHT = "#E0F2E6";
export const SUCCESS_DARK = "#7BD99A";
export const SUCCESS_BG_DARK = "#17301F";
export const WARNING_LIGHT = "#774900";
export const WARNING_BG_LIGHT = "#FBEED0";
export const WARNING_DARK = "#F2C063";
export const WARNING_BG_DARK = "#352808";

// Button variant and state colors
export const BUTTON_DISABLED_BG_LIGHT = "#DDD6D8";
export const BUTTON_DISABLED_BG_DARK = "#2C2224";
export const BUTTON_TONAL_BG_LIGHT = "#F9E3E7";
export const BUTTON_TONAL_BG_DARK = "#38151C";
export const BUTTON_TONAL_FG_LIGHT = "#9E0E26";
export const BUTTON_TONAL_FG_DARK = "#FFB3BF";

// Android switch fallback colors (Material 3 / NitroUI-style track and outline)
export const SWITCH_TRACK_OFF_LIGHT = "#E8E3E5";
export const SWITCH_TRACK_OFF_DARK = "#36292C";
export const SWITCH_OUTLINE_LIGHT = "#9E9295";
export const SWITCH_OUTLINE_DARK = "#7A6B6E";

// Blood simulation palette
export const CHAMBER_BG_LIGHT = "#36050F";
export const CHAMBER_BG_DARK = "#26040A";
export const CHAMBER_GRADIENT_LIGHT = "#6D0B1E";
export const CHAMBER_GRADIENT_DARK = "#520816";
export const CHAMBER_ACCENT = "#FF4D6D";
export const AURA_OUTER_COLOR = "#FF2E4D";
export const AURA_INNER_COLOR = "#FB3758";
export const CELL_BG_COLOR = "#E11D48";
export const CELL_DEEP_COLOR = "#880B20";
export const CELL_HIGHLIGHT_COLOR = "#FF8FA3";
export const CELL_DIMPLE_COLOR = "#5A0716";
export const DROP_BG_COLOR = "#FF3355";
export const DROP_DEEP_COLOR = "#9E0B22";
export const DROP_BORDER_COLOR = "#FFA3B2";
export const WAVE_BACK_GRADIENT = "#B8102C";
export const WAVE_FRONT_GRADIENT = "#E81C3E";
export const WAVE_FRONT_BORDER = "#FF758F";
export const HUD_PAUSED_DOT = "#A38B90";
export const HUD_LIVE_TEXT = "#FFB3BF";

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

const lightColors: AppColorScheme = {
  // Primary & accent
  primary: BLOOD,
  onPrimary: "#FFFFFF",
  accent: BLOOD,
  inversePrimary: BLOOD_BRIGHT,

  // Text & surfaces
  onSurface: INK_LIGHT,
  onSurfaceVariant: "#5C4D50",
  surface: PAPER_LIGHT,
  surfaceContainerLowest: SURFACE_LOW_LIGHT,
  surfaceContainerLow: SURFACE_LOW_LIGHT,
  surfaceContainer: "#EFEAED",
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
  secondary: "#8F4A55",
  onSecondary: "#FFFFFF",
  tertiary: "#77565B",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#FFD9DF",
  onTertiaryContainer: "#2C1519",
  scrim: "#000000",
  sheetScrim: withAlpha("#000000", 0.24),
  shadow: "#000000",
  chamberBg: CHAMBER_BG_LIGHT,
  chamberGradient: CHAMBER_GRADIENT_LIGHT,
  chamberBorder: withAlpha(CHAMBER_ACCENT, 0.3),
};

const darkColors: AppColorScheme = {
  // Primary & accent
  primary: BLOOD,
  onPrimary: "#FFFFFF",
  accent: BLOOD_BRIGHT,
  inversePrimary: BLOOD_BRIGHT,

  // Text & surfaces
  onSurface: INK_DARK,
  onSurfaceVariant: "#A89A9D",
  surface: PAPER_DARK,
  surfaceContainerLowest: "#0B0708",
  surfaceContainerLow: SURFACE_LOW_DARK,
  surfaceContainer: "#23191B",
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
  outlineVariant: "#332629",

  // Supporting roles & overlays
  secondary: BUTTON_TONAL_FG_DARK,
  onSecondary: "#4D0814",
  tertiary: "#D7BCC1",
  onTertiary: "#3A282B",
  tertiaryContainer: "#523D41",
  onTertiaryContainer: "#F4D8DD",
  scrim: "#000000",
  sheetScrim: withAlpha("#000000", 0.45),
  shadow: "#000000",
  chamberBg: CHAMBER_BG_DARK,
  chamberGradient: CHAMBER_GRADIENT_DARK,
  chamberBorder: withAlpha(CHAMBER_ACCENT, 0.22),
};

export const BloodLightTheme: AppThemeData = createThemeData({
  isDark: false,
  seedColor: BLOOD,
  colors: lightColors,
});

export const BloodDarkTheme: AppThemeData = createThemeData({
  isDark: true,
  seedColor: BLOOD,
  colors: darkColors,
});

export const BloodTheme: AppThemePair = {
  light: BloodLightTheme,
  dark: BloodDarkTheme,
};

export const BLOOD_SIM_COLORS = {
  blood: BLOOD,
  bloodBright: BLOOD_BRIGHT,
  chamberBgLight: CHAMBER_BG_LIGHT,
  chamberBgDark: CHAMBER_BG_DARK,
  chamberGradientLight: CHAMBER_GRADIENT_LIGHT,
  chamberGradientDark: CHAMBER_GRADIENT_DARK,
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
} as const;

function parseHexChannels(hex: string): readonly [number, number, number] {
  const normalized = hex.replace("#", "");
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ];
}

/** Mixes two `#RRGGBB` colors linearly using the same per-channel rounding as `blood-native`. */
export function mixHex(
  baseHex: string,
  tintHex: string,
  amount: number,
): string {
  const [r1, g1, b1] = parseHexChannels(baseHex);
  const [r2, g2, b2] = parseHexChannels(tintHex);
  const k = Math.min(Math.max(amount, 0), 1);
  const mixChannel = (x: number, y: number) =>
    Math.floor(x + (y - x) * k + 0.5)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${mixChannel(r1, r2)}${mixChannel(g1, g2)}${mixChannel(b1, b2)}`;
}

export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = parseHexChannels(hex);
  const clamped = Math.min(Math.max(alpha, 0), 1);
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}
