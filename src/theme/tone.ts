import { ActiveTheme } from "./active-theme";
import { mixHex } from "./color-utils";
import type { AppColorScheme } from "./theme-types";

/** Semantic status tone. `success` went well, `warning` needs attention soon, `danger` is an error, and `neutral` is informational. */
export type Tone = "neutral" | "success" | "warning" | "danger";

/** `ink` is for text and icons on `back`, targeting at least 4.5:1 contrast. */
export interface ToneColors {
  ink: string;
  back: string;
}

/** Resolves semantic status colors from an `AppColorScheme` (matching `blood-route-kit/src/tone.blood`). */
export function toneFromColors(kind: Tone, colors: AppColorScheme): ToneColors {
  switch (kind) {
    case "neutral":
      return { ink: colors.onSurface, back: colors.surfaceContainerHigh };
    case "success":
      return { ink: colors.success, back: colors.successContainer };
    case "warning":
      return { ink: colors.warning, back: colors.warningContainer };
    case "danger":
      return {
        ink: colors.error,
        back: mixHex(colors.surfaceContainerLow, colors.error, 0.1),
      };
  }
}

/** Returns the semantic status colors for the given dark mode flag: `tone("success", dark)`. */
export function tone(kind: Tone, dark: boolean): ToneColors {
  const colors = dark ? ActiveTheme.dark.colors : ActiveTheme.light.colors;
  return toneFromColors(kind, colors);
}
