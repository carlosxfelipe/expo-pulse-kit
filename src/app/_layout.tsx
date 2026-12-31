// import { NavigationBar } from "expo-navigation-bar";
import { useFonts } from "expo-font";
import { Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Platform,
  StyleSheet,
  View,
  type AppStateStatus,
} from "react-native";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider, REQUIRE_AUTH, useAuthSession } from "@/auth";
import { WebPhoneFrame, WebPhoneInsets } from "@/components";
import { AppThemeProvider, toNavigationTheme, useAppTheme } from "@/theme";

// Reanimated 4 + React 19 triggers false-positive `strict` render-read warnings when
// AnimatedComponent's PropsFilter evaluates initial `useAnimatedStyle` values on re-renders.
configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

SplashScreen.preventAutoHideAsync();

const WEB_FONTS: Parameters<typeof useFonts>[0] =
  Platform.OS === "web"
    ? {
        Lucide: require("@react-native-vector-icons/lucide/fonts/Lucide.ttf"),
      }
    : {};

function onAppResumed() {
  // Hook to refresh session or sync data when returning to foreground.
}

function onAppPaused() {
  // Hook to pause timers or persist transient state in background.
}

function RootNavigator() {
  const theme = useAppTheme();
  const { isAuthenticated } = useAuthSession();
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== "web");
  const [fontsLoaded, fontsError] = useFonts(WEB_FONTS);
  const isReady = hasHydrated && (fontsLoaded || Boolean(fontsError));

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextState: AppStateStatus) => {
        if (nextState === "active") {
          onAppResumed();
        } else if (nextState === "background") {
          onAppPaused();
        }
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  if (!isReady) {
    return (
      <View style={styles.webLoading}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ThemeProvider value={toNavigationTheme(theme)}>
      <StatusBar style={theme.isDark ? "light" : "dark"} />
      {/* <NavigationBar style={theme.isDark ? "light" : "dark"} /> */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!REQUIRE_AUTH || isAuthenticated}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Protected guard={REQUIRE_AUTH && !isAuthenticated}>
          <Stack.Screen name="login" />
        </Stack.Protected>
        <Stack.Screen
          name="bottom-sheet"
          options={{
            presentation: "formSheet",
            headerShown: false,
            sheetAllowedDetents: Platform.OS === "ios" ? [0.5, 1] : [0.5, 0.93],
            sheetInitialDetentIndex: 0,
            sheetGrabberVisible: true,
            sheetCornerRadius: Platform.OS === "ios" ? -1 : 28,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppThemeProvider>
        <WebPhoneFrame>
          <SafeAreaProvider>
            <WebPhoneInsets>
              <RootNavigator />
            </WebPhoneInsets>
          </SafeAreaProvider>
        </WebPhoneFrame>
      </AppThemeProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  webLoading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
