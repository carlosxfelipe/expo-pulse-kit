<h1 align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/logo-pulse-dark.svg#still">
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/logo-pulse-light.svg#still">
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-pulse-dark.svg">
    <img src="assets/logo-pulse-light.svg" width="550" alt="Expo Pulse Kit">
  </picture>
</h1>

<p align="center"><b>Cross-platform starter kit for iOS, Android, and Web, built with Expo and React Native.</b></p>

<div align="center">

[![Expo SDK 58](https://img.shields.io/badge/Expo_SDK-58-C4122F?style=flat&labelColor=16090C)](https://docs.expo.dev/versions/v58.0.0/)
[![React Native 0.88](https://img.shields.io/badge/React_Native-0.88-C4122F?style=flat&labelColor=16090C)](https://reactnative.dev/)
[![Platforms](https://img.shields.io/badge/platforms-iOS%2C%20Android%20%26%20Web-C4122F?style=flat&labelColor=16090C)](#how-to-run-the-project)
[![License](https://img.shields.io/badge/license-MIT-C4122F?style=flat&labelColor=16090C)](LICENSE)

</div>

> **⚠️ THIS PROJECT IS CURRENTLY UNDER DEVELOPMENT.**

Note: The web version would require dedicated adjustments to be treated as a standalone web product. The main focus of this template is mobile (Android and iOS), so the web build is intended only as a quick workaround.

This project is a starter kit template configured for cross-platform development (iOS, Android, and Web) using Expo.

## Preview

The Explore screen compares the Blood, Blue, and Purple themes in both appearance modes.

### Light Mode

![Expo Pulse Kit — Explore screen with Blood, Blue, and Purple themes in light mode](preview/themes-light.png)

### Dark Mode

![Expo Pulse Kit — Explore screen with Blood, Blue, and Purple themes in dark mode](preview/themes-dark.png)

## How to use this template in a new project

1. **Create a new Expo project:**

   ```bash
   npx create-expo-app@latest my-app
   ```

2. **Install icon and SVG dependencies:**
   Since the icon and rating components in this template use `@react-native-vector-icons/lucide` and `react-native-svg`, install both dependencies in your new project:

   ```bash
   npx expo install @react-native-vector-icons/lucide react-native-svg
   ```

3. **Set up the folder structure:**
   - Delete the default `src` folder generated in your new project.
   - Copy the `src` folder from this template (`expo-pulse-kit`) and paste it into the root of your new project.

   **Tip:** To do this automatically via terminal without downloading manually, run the following command in the root of your new project:

   ```bash
   rm -rf src && npx --yes degit carlosxfelipe/expo-pulse-kit/src src --force
   ```

## How to run the project

To start the project, run:

```bash
npm run android
npm run ios
npm run web
```

## Tab Bar Customization (Native Tabs vs JS Tabs)

This template includes native tab bars on mobile by default (`IosNativeTabs` with liquid glass on iOS and `AndroidNativeTabs` with Material 3 on Android), while Web uses the traditional Expo Router `Tabs` (`expo-router/js-tabs`) fallback.
If you prefer not to use native tabs on iOS or Android and want the JS `Tabs` fallback instead, open `src/app/(tabs)/_layout.tsx` and remove the corresponding platform block:

```tsx
if (Platform.OS === "ios") {
  return <IosNativeTabs colors={colors} tabs={TABS} />;
}

if (Platform.OS === "android") {
  return <AndroidNativeTabs colors={colors} tabs={TABS} />;
}
```

Tab definitions (`TABS` in `src/app/(tabs)/_layout.tsx`) are shared across `IosNativeTabs`, `AndroidNativeTabs`, and `Tabs`.

## Foldable Support (iPhone Duo)

Initial support for **iPhone Duo** has been added by applying horizontal safe area insets (`insets.left` and `insets.right`) across scrollable screens so content stays clear of side cutouts.

For the best experience on **iPhone Duo**, keep **`IosNativeTabs`** enabled on iOS (the default behavior in `src/app/(tabs)/_layout.tsx`), as the native tab bar automatically adapts to the device's layout.

## Android 3-Button Navigation Support

By default, this template does not bundle `expo-navigation-bar` because not every project targets Android's classic 3-button navigation bar. If you want the 3-button navigation bar icons and background to adapt cleanly to the app's Light/Dark theme, follow these steps:

1. **Install `expo-navigation-bar`:**

   ```bash
   npx expo install expo-navigation-bar
   ```

2. **Add the config plugin in `app.json`:**
   Add `"expo-navigation-bar"` with `"enforceContrast": false` to the `expo.plugins` array so Android does not force a default contrast scrim over the navigation bar:

   ```json
   [
     "expo-navigation-bar",
     {
       "enforceContrast": false
     }
   ]
   ```

3. **Render `NavigationBar` in `src/app/_layout.tsx`:**
   Import `NavigationBar` from `expo-navigation-bar` and render it inside `RootNavigator` alongside `StatusBar` so its button style follows the active theme:

   ```tsx
   import { NavigationBar } from "expo-navigation-bar";
   ```

   ```tsx
   <StatusBar style={theme.isDark ? "light" : "dark"} />
   <NavigationBar style={theme.isDark ? "light" : "dark"} />
   ```

4. **Rebuild the native Android app:**
   Since the `app.json` plugin updates native Android configuration, trigger a new native Android build for the `enforceContrast` setting to take effect.

## Authentication Flow

Route protection is handled with `Stack.Protected` in `src/app/_layout.tsx` and controlled by the `REQUIRE_AUTH` flag in `src/auth/auth-session.tsx`:

```ts
// Set to false to disable the login flow and start directly on the main tabs.
export const REQUIRE_AUTH = false;
```

- `REQUIRE_AUTH = false` (default) — skips the login screen and opens directly on the main tabs (`Home`, `Explore`, `Profile`).
- `REQUIRE_AUTH = true` — starts on `/login` (`src/app/login.tsx`) and redirects to the main tabs after signing in.

## Themes (Blood / Blue / Purple, Light / Dark)

The template supports three color themes, **Blood**, **Blue**, and **Purple**, and three appearance modes: **Light**, **Dark**, and **System** (`ThemeMode`). Each color theme provides light and dark palettes. The default color theme is **Blood**; the default appearance mode is **System**. Semantic status tones (`Tone`) are defined in `src/theme/tone.ts`.

**Where to customize:**

- **Blood colors:** edit the palette constants or `lightColors` / `darkColors` in `src/theme/blood-theme.ts`.
- **Blue colors:** edit the palette constants or `lightColors` / `darkColors` in `src/theme/blue-theme.ts`.
- **Purple colors:** edit the palette constants or `lightColors` / `darkColors` in `src/theme/purple-theme.ts`.
- **Available themes and default:** update `ThemeName`, `THEMES`, `THEME_NAME_LABELS`, and `DEFAULT_THEME_NAME` in `src/theme/active-theme.ts`.
- **Palette modules:** import `BloodPalette`, `BluePalette`, or `PurplePalette` from `@/theme` to access each palette's tokens, helpers, and resolved theme objects without name collisions.
- **Default appearance mode in code:** update `useState<ThemeMode>("system")` in `src/theme/theme-mode.tsx` (`"light"`, `"dark"`, or `"system"`).
- **At runtime (UI):** use the **Appearance** selector (`Light`, `Dark`, `System`) and the **Theme** selector (`Blood`, `Blue`, `Purple`) on the **Profile** screen, or call `setThemeMode` / `setThemeName` from `useThemeMode()`.
- **Semantic tones:** update tone mappings in `src/theme/tone.ts`.

## Components & Screens

- **Screens (`src/app/`):** `login.tsx`, `bottom-sheet.tsx` (global native `formSheet` route for `AppBottomSheet` on iOS/Android), `(tabs)/(home)/` (Home), `(tabs)/explore/` (interactive component showcase + pushed `detail.tsx` screen), and `(tabs)/profile/` (Profile).
- **Platform Headers (`src/layouts/native-stack-options.ts`):** `(home)` and `explore` use `useTabStackScreenOptions()` — on iOS, a native `<Stack>` header (`headerLargeTitleEnabled`, `headerTransparent`, Liquid Glass / soft scroll-edge blur) with `contentInsetAdjustmentBehavior="automatic"` on scrollable views, and on Android and Web, a standard `<Stack>` header; `profile` uses a headerless `<Stack>` (`headerShown: false`).
- **Components (`src/components/`):**
  - **Controls (`controls/`):** `AppButton`, `AppCalendar`, `AppCheckbox`, `AppChip` / `AppChips`, `AppCode`, `AppComboboxSheet`, `AppEditable`, `AppIconButton`, `AppInputError`, `AppRadioGroup`, `AppRating`, `AppSearch`, `AppSelect` / `AppSelectSheet`, `AppSlider`, `AppStepper`, `AppSwitch`, `AppTextField` (`countTextChars`), and `web-autofill.ts`.
  - **Display (`display/`):** `AppAvatar`, `AppBadge` / `AppBadgeCount`, `AppIcon`, `AppSteps`, and `AppText`.
  - **Features (`features/`):** `BloodAnimation`.
  - **Feedback (`feedback/`):** `AppBanner`, `AppEmptyState`, `AppProgressBar`, `AppSkeleton` (`AppSkeletonGroup`, `AppSkeletonText`), and `AppToast`.
  - **Layout (`layout/`):** `AppAccordion`, `AppBottomSheet`, `AppCard` (`AppCardButton`, `AppCardHeader`, `AppCardFooter`), `AppDialog`, `AppDivider`, `AppItem` / `AppItemSwitch` / `AppItemValue` / `AppItemText`, `AppMenuSheet`, `AppSortable`, `AppTabs`, `KeyboardAvoidingScrollView`, and `WebPhoneFrame` / `WebPhoneInsets`.

## E2E Testing with Maestro

All screens, tabs (`IosNativeTabs` on iOS, `AndroidNativeTabs` on Android, and `Tabs` on Web), inputs, buttons, and switches are already wired for **Maestro** automated testing (ready to run once you add your `.maestro/` flow files):

- **Centralized registry:** `testIds` in `src/constants/test-ids.ts` (e.g., `testIds.login.emailInput`, `testIds.tabs.explore`, `testIds.profile.signOutButton`).
- **Cross-platform helpers:** `testProps`, `leafTestProps`, and `viewTestProps` in `src/constants/test-ids.ts` handle `collapsable={false}` (preventing Android view flattening) and iOS accessibility separation (so nested controls like `AppSwitch` inside preference rows remain independently targetable).

## Web Support

Since targeting the web is not the primary focus of most React Native projects, this template prioritizes mobile (iOS and Android). Even so, a few targeted adjustments are included to keep the React Native Web experience smooth:

- **Device frame preview (`src/components/layout/web-phone-frame.web.tsx` & `src/app/+html.tsx`):** displays a landscape tablet frame on viewports at least `1200×700`, a `393×852` phone frame on smaller desktop viewports, and fills compact screens (`<= 500px`). `WebPhoneInsets` provides simulated safe-area insets for each frame.
- **Autofill handling (`src/components/controls/web-autofill.ts` & `AppTextField`):** prevents browser autofill from overriding theme colors or overlapping floating labels.
- **Hover & cursor states (`AppButton`):** adds subtle hover feedback and appropriate pointer/disabled cursors on desktop browsers.
- **JS Tabs fallback (`src/app/(tabs)/_layout.tsx`):** renders the standard Expo Router `Tabs` layout on Web (and on mobile if you disable the native tab bars).
- **Bottom Sheet web overlay (`src/components/layout/app-bottom-sheet.web.tsx`):** renders a dimmed backdrop, border, grabber, and drag gesture inside `#app` on Web, while iOS and Android present the native `formSheet` route (`src/app/bottom-sheet.tsx`).
- **Web build & static hosting (`app.json`):** `web.output` defaults to `"server"` (SSR), so `npx expo export --platform web` generates `dist/client/` and `dist/server/` (requiring a server adapter such as `expo-server/adapter/netlify` on Netlify). If you do not need API routes (`+api.ts`) or per-request SSR, you can switch `web.output` to `"static"` and publish `dist/` directly on static hosts like Netlify without losing any of the template's visual features.

## Recommended scripts

Add the following scripts to the `package.json` of your new project:

```json
"scripts": {
  "start": "expo start",
  "reset-project": "node ./scripts/reset-project.js",
  "android": "expo start --android",
  "android:native": "expo run:android",
  "ios": "expo start --ios",
  "ios:native": "expo run:ios",
  "web": "expo start --web",
  "lint": "expo lint",
  "build:android": "npx expo prebuild --platform android && cd android && ./gradlew assembleRelease && cd .. && mkdir -p apk && cp android/app/build/outputs/apk/release/app-release.apk \"apk/$npm_package_name-v$npm_package_version.apk\""
}
```

- **`android` / `ios`** — starts the Expo server targeting the platform without recompiling (ideal for Expo Go).
- **`android:native` / `ios:native`** — builds and runs the app natively (`expo run`).
- **`build:android`** — builds the release APK and copies it to the `apk/` folder with the name and version from `package.json`.

## License

This project is licensed under the [MIT License](LICENSE).
