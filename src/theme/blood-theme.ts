import {
  type AppColorScheme,
  type AppThemeData,
  type AppThemePair,
  createThemeData,
} from "./theme-types";

// Seed color matching blood-route-kit/src/theme.blood (`BLOOD`).
const BLOOD_SEED = "#C4122F";

// Palette ported from blood-route-kit/src/theme.blood:
// primary `#C4122F`, ink `#16090C`, paper `#F3F4F6`, surface high `#E8E3E5`,
// error `#C23B1B`, success `#1B6B3A`/`#E0F2E6`, warning `#774900`/`#FBEED0`,
// tonal `#F9E3E7` / `#9E0E26`, and switch outline `#9E9295`.
const lightColors: AppColorScheme = {
  primary: "#C4122F",
  onPrimary: "#FFFFFF",
  primaryContainer: "#F9E3E7",
  onPrimaryContainer: "#9E0E26",
  secondary: "#8F4A55",
  onSecondary: "#FFFFFF",
  secondaryContainer: "#F9E3E7",
  onSecondaryContainer: "#9E0E26",
  tertiary: "#77565B",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#FFD9DF",
  onTertiaryContainer: "#2C1519",
  error: "#C23B1B",
  onError: "#FFFFFF",
  errorContainer: mixHex("#FFFFFF", "#C23B1B", 0.1),
  onErrorContainer: "#C23B1B",
  success: "#1B6B3A",
  successContainer: "#E0F2E6",
  warning: "#774900",
  warningContainer: "#FBEED0",
  surface: "#F3F4F6",
  surfaceContainerLowest: "#FFFFFF",
  surfaceContainerLow: "#FFFFFF",
  surfaceContainer: "#EFEAED",
  surfaceContainerHigh: "#E8E3E5",
  surfaceContainerHighest: "#DDD6D8",
  onSurface: "#16090C",
  onSurfaceVariant: "#5C4D50",
  outline: "#9E9295",
  outlineVariant: "#D5CCD0",
  inverseSurface: "#2B2022",
  onInverseSurface: "#F7F1F1",
  inversePrimary: "#FF5C75",
  scrim: "#000000",
  shadow: "#000000",
  online: "#2E7D32",
};

// Dark palette ported from blood-route-kit/src/theme.blood:
// primary `#C4122F`, bright accent `#FF5C75`, ink `#F7F1F1`, paper `#100B0C`,
// surface low `#1C1416`, surface high `#2B2022`, track off `#36292C`,
// error `#FF9A76`, success `#7BD99A`/`#17301F`, warning `#F2C063`/`#352808`,
// tonal `#38151C` / `#FFB3BF`, and switch outline `#7A6B6E`.
const darkColors: AppColorScheme = {
  primary: "#C4122F",
  onPrimary: "#FFFFFF",
  primaryContainer: "#38151C",
  onPrimaryContainer: "#FFB3BF",
  secondary: "#FFB3BF",
  onSecondary: "#4D0814",
  secondaryContainer: "#38151C",
  onSecondaryContainer: "#FFB3BF",
  tertiary: "#D7BCC1",
  onTertiary: "#3A282B",
  tertiaryContainer: "#523D41",
  onTertiaryContainer: "#F4D8DD",
  error: "#FF9A76",
  onError: "#16090C",
  errorContainer: mixHex("#1C1416", "#FF9A76", 0.1),
  onErrorContainer: "#FF9A76",
  success: "#7BD99A",
  successContainer: "#17301F",
  warning: "#F2C063",
  warningContainer: "#352808",
  surface: "#100B0C",
  surfaceContainerLowest: "#0B0708",
  surfaceContainerLow: "#1C1416",
  surfaceContainer: "#23191B",
  surfaceContainerHigh: "#2B2022",
  surfaceContainerHighest: "#36292C",
  onSurface: "#F7F1F1",
  onSurfaceVariant: "#A89A9D",
  outline: "#7A6B6E",
  outlineVariant: "#332629",
  inverseSurface: "#F7F1F1",
  onInverseSurface: "#16090C",
  inversePrimary: "#FF5C75",
  scrim: "#000000",
  shadow: "#000000",
  online: "#4CAF50",
};

export const BloodLightTheme: AppThemeData = createThemeData({
  isDark: false,
  seedColor: BLOOD_SEED,
  colors: lightColors,
});

export const BloodDarkTheme: AppThemeData = createThemeData({
  isDark: true,
  seedColor: BLOOD_SEED,
  colors: darkColors,
});

export const BloodTheme: AppThemePair = {
  light: BloodLightTheme,
  dark: BloodDarkTheme,
};

// Blood simulation palette ported 1:1 from blood-route-kit/src/theme.blood.
export const BLOOD_SIM_COLORS = {
  blood: "#C4122F",
  bloodBright: "#FF5C75",
  chamberBgLight: "#36050F",
  chamberBgDark: "#26040A",
  chamberGradientLight: "#6D0B1E",
  chamberGradientDark: "#520816",
  chamberAccent: "#FF4D6D",
  auraOuterColor: "#FF2E4D",
  auraInnerColor: "#FB3758",
  cellBgColor: "#E11D48",
  cellDeepColor: "#880B20",
  cellHighlightColor: "#FF8FA3",
  cellDimpleColor: "#5A0716",
  dropBgColor: "#FF3355",
  dropDeepColor: "#9E0B22",
  dropBorderColor: "#FFA3B2",
  waveBackGradient: "#B8102C",
  waveFrontGradient: "#E81C3E",
  waveFrontBorder: "#FF758F",
  hudPausedDot: "#A38B90",
  hudLiveText: "#FFB3BF",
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
