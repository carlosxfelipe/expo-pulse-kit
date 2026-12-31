import { Tabs } from "expo-router/js-tabs";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppIcon, type AppIconName } from "@/components";
import { testIds } from "@/constants/test-ids";
import { AndroidNativeTabs, IosNativeTabs } from "@/layouts/native-tabs";
import { useAppTheme, withAlpha } from "@/theme";

export interface TabItem {
  name: string;
  title: string;
  testID?: string;
  accessibilityLabel?: string;
  activeIcon: AppIconName;
  inactiveIcon: AppIconName;
}

const TABS: readonly TabItem[] = [
  {
    name: "(home)",
    title: "Home",
    testID: testIds.tabs.home,
    accessibilityLabel: "Home",
    activeIcon: "house",
    inactiveIcon: "house", // Optional: swap for an outline variant if available in your icon set
  },
  {
    name: "explore",
    title: "Explore",
    testID: testIds.tabs.explore,
    accessibilityLabel: "Explore",
    activeIcon: "compass",
    inactiveIcon: "compass", // Optional: swap for an outline variant if available in your icon set
  },
  {
    name: "profile",
    title: "Profile",
    testID: testIds.tabs.profile,
    accessibilityLabel: "Profile",
    activeIcon: "user",
    inactiveIcon: "user", // Optional: swap for an outline variant if available in your icon set
  },
];

function TabBarIcon({
  focused,
  activeIcon,
  inactiveIcon,
}: {
  focused: boolean;
  activeIcon: AppIconName;
  inactiveIcon: AppIconName;
}) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.pill}>
      <AppIcon
        name={focused ? activeIcon : inactiveIcon}
        size={22}
        color={focused ? colors.primary : withAlpha(colors.onSurface, 0.45)}
      />
    </View>
  );
}

export default function MainShellLayout() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const inactiveColor = withAlpha(colors.onSurface, 0.45);
  const topBorderColor = withAlpha(colors.onSurface, 0.12);

  // If you don't want the native tab bars, comment out these blocks to use the JS Tabs fallback.
  if (Platform.OS === "ios") {
    return <IosNativeTabs colors={colors} tabs={TABS} />;
  }

  if (Platform.OS === "android") {
    return <AndroidNativeTabs colors={colors} tabs={TABS} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: "below-icon",
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: inactiveColor,
        tabBarLabelStyle: styles.label,
        tabBarIconStyle: styles.icon,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: topBorderColor,
          borderTopWidth: 0.5,
          height: 72 + insets.bottom,
          paddingTop: 4,
          paddingBottom: insets.bottom,
        },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarButtonTestID: tab.testID,
            tabBarAccessibilityLabel: tab.accessibilityLabel ?? tab.title,
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                focused={focused}
                activeIcon={tab.activeIcon}
                inactiveIcon={tab.inactiveIcon}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 26,
    height: 26,
  },
  pill: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    marginTop: 2,
  },
});
