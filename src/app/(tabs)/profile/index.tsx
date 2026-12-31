import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuthSession } from "@/auth";
import {
  AppAvatar,
  AppButton,
  AppCard,
  AppDivider,
  AppItemSwitch,
  AppText,
} from "@/components";
import { testIds, testProps, viewTestProps } from "@/constants/test-ids";
import {
  THEME_MODE_LABELS,
  THEME_NAME_LABELS,
  type ThemeMode,
  type ThemeName,
  useAppTheme,
  useThemeMode,
} from "@/theme";

const THEME_MODES: readonly { mode: ThemeMode; testID: string }[] = [
  { mode: "light", testID: testIds.profile.themeLightButton },
  { mode: "dark", testID: testIds.profile.themeDarkButton },
  { mode: "system", testID: testIds.profile.themeSystemButton },
];

const THEME_NAMES: readonly { name: ThemeName; testID: string }[] = [
  { name: "blood", testID: testIds.profile.themeBloodButton },
  { name: "blue", testID: testIds.profile.themeBlueButton },
  { name: "purple", testID: testIds.profile.themePurpleButton },
];

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statItem}>
      <AppText variant="titleLarge" weight="semiBold" style={styles.statValue}>
        {value}
      </AppText>
      <AppText variant="bodySmall" color="onSurfaceVariant">
        {label}
      </AppText>
    </View>
  );
}

export default function ProfileScreen() {
  const { colors, isDark } = useAppTheme();
  const { themeMode, setThemeMode, themeName, setThemeName } = useThemeMode();
  const { signOut } = useAuthSession();
  const insets = useSafeAreaInsets();
  const isIos = Platform.OS === "ios";

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const appearanceLabel =
    themeMode === "system"
      ? isDark
        ? "System (Dark)"
        : "System (Light)"
      : THEME_MODE_LABELS[themeMode];

  const handleSignOut = () => {
    if (Platform.OS === "web") {
      if (
        typeof window !== "undefined" &&
        window.confirm("Are you sure you want to sign out of your account?")
      ) {
        signOut();
      }
      return;
    }

    Alert.alert(
      "Sign out",
      "Are you sure you want to sign out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Sign out", style: "destructive", onPress: signOut },
      ],
    );
  };

  return (
    <View
      {...viewTestProps(testIds.profile.screen)}
      style={[styles.screen, { backgroundColor: colors.surface }]}
    >
      <ScrollView
        {...viewTestProps(testIds.profile.scroll)}
        contentInsetAdjustmentBehavior={isIos ? "automatic" : undefined}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: (isIos ? 0 : insets.top) + 24,
            paddingLeft: insets.left + 20,
            paddingRight: insets.right + 20,
            paddingBottom: 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <AppAvatar
            name="User Profile"
            size={88}
            icon="user"
            iconSize={36}
            accessibilityLabel="User avatar"
            testID={testIds.profile.avatar}
            style={styles.avatar}
          />
          <AppText
            variant="headlineSmall"
            weight="semiBold"
            testID={testIds.profile.title}
          >
            User Profile
          </AppText>
          <AppText
            variant="bodyMedium"
            color="onSurfaceVariant"
            style={styles.handle}
            testID={testIds.profile.description}
          >
            user@example.com
          </AppText>
        </View>

        <AppCard
          direction="row"
          justify="space-around"
          paddingVertical={16}
          paddingHorizontal={12}
          gap={0}
          style={styles.statsCard}
        >
          <ProfileStat label="Routes" value="12" />
          <ProfileStat label="Saved" value="28" />
          <ProfileStat label="Km" value="148" />
        </AppCard>

        <AppText
          variant="labelMedium"
          color="onSurfaceVariant"
          style={styles.sectionHeader}
        >
          PREFERENCES
        </AppText>

        <AppCard padding={0} gap={0} style={styles.preferencesCard}>
          <AppItemSwitch
            title="Notifications"
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            testID={testIds.profile.notificationsRow}
            switchTestID={testIds.profile.notificationsSwitch}
          />

          <AppDivider inset={16} />

          <View style={styles.appearanceBlock}>
            <View style={styles.appearanceTop}>
              <AppText variant="bodyLarge">Appearance</AppText>
              <AppText variant="bodyMedium" color="onSurfaceVariant">
                {appearanceLabel}
              </AppText>
            </View>

            <View style={styles.appearanceOptions}>
              {THEME_MODES.map(({ mode, testID }) => {
                const selected = themeMode === mode;
                const label = THEME_MODE_LABELS[mode];

                return (
                  <Pressable
                    key={mode}
                    onPress={() => setThemeMode(mode)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    {...testProps(testID, label)}
                    style={({ pressed }) => [
                      styles.themeOption,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.surfaceContainerHigh,
                      },
                      pressed && styles.pressed,
                    ]}
                  >
                    <AppText
                      variant="labelMedium"
                      weight="semiBold"
                      style={{
                        color: selected ? colors.onPrimary : colors.onSurface,
                      }}
                    >
                      {label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <AppDivider inset={16} />

          <View style={styles.appearanceBlock}>
            <View style={styles.appearanceTop}>
              <AppText variant="bodyLarge">Theme</AppText>
              <AppText variant="bodyMedium" color="onSurfaceVariant">
                {THEME_NAME_LABELS[themeName]}
              </AppText>
            </View>

            <View style={styles.appearanceOptions}>
              {THEME_NAMES.map(({ name, testID }) => {
                const selected = themeName === name;
                const label = THEME_NAME_LABELS[name];

                return (
                  <Pressable
                    key={name}
                    onPress={() => setThemeName(name)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    {...testProps(testID, label)}
                    style={({ pressed }) => [
                      styles.themeOption,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.surfaceContainerHigh,
                      },
                      pressed && styles.pressed,
                    ]}
                  >
                    <AppText
                      variant="labelMedium"
                      weight="semiBold"
                      style={{
                        color: selected ? colors.onPrimary : colors.onSurface,
                      }}
                    >
                      {label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </AppCard>

        <View style={styles.actions}>
          <AppButton
            label="Sign out"
            variant="outlined"
            leftIcon="log-out"
            fullWidth
            onPress={handleSignOut}
            testID={testIds.profile.signOutButton}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    marginBottom: 14,
  },
  handle: {
    marginTop: 4,
  },
  statsCard: {
    marginBottom: 24,
  },
  preferencesCard: {
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  statValue: {
    fontVariant: ["tabular-nums"],
  },
  sectionHeader: {
    marginBottom: 8,
    marginLeft: 4,
    letterSpacing: 0.6,
  },
  appearanceBlock: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  appearanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appearanceOptions: {
    flexDirection: "row",
    gap: 8,
  },
  themeOption: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.78,
  },
  actions: {
    marginTop: 4,
  },
});
