import { isLiquidGlassAvailable } from "expo-glass-effect";
import type { ComponentProps } from "react";
import type { Stack } from "expo-router";
import { Platform } from "react-native";

import { useAppTheme } from "@/theme";

type StackScreenOptions = ComponentProps<typeof Stack>["screenOptions"];

/**
 * Shared Stack screenOptions for tab sub-stacks with a native/Stack header:
 * large-title translucent header on iOS and standard header on Android/Web.
 */
export function useTabStackScreenOptions(): StackScreenOptions {
  const { colors, isDark } = useAppTheme();
  const isIos = Platform.OS === "ios";
  const hasLiquidGlass = isIos && isLiquidGlassAvailable();

  if (!isIos) {
    return {
      headerShown: true,
      headerShadowVisible: false,
      // "minimal" hides the previous screen title next to the back chevron (use "default" to show it).
      headerBackButtonDisplayMode: "minimal",
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.onSurface,
      headerTitleStyle: { color: colors.onSurface },
      contentStyle: { backgroundColor: colors.surface },
    };
  }

  return {
    headerShown: true,
    headerLargeTitleEnabled: true,
    headerTransparent: true,
    headerBlurEffect: hasLiquidGlass
      ? undefined
      : isDark
        ? "systemUltraThinMaterialDark"
        : "systemUltraThinMaterialLight",
    scrollEdgeEffects: hasLiquidGlass ? { top: "soft" } : undefined,
    headerShadowVisible: false,
    headerLargeTitleShadowVisible: false,
    // "minimal" hides the previous screen title next to the back chevron (use "default" to show it).
    headerBackButtonDisplayMode: "minimal",
    headerTintColor: colors.primary,
    headerTitleStyle: { color: colors.onSurface },
    headerLargeTitleStyle: { color: colors.onSurface },
    contentStyle: { backgroundColor: colors.surface },
  };
}
