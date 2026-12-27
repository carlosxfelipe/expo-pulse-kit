import { useIsFocused } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppButton,
  AppSwitch,
  AppText,
  AppTextField,
  BloodAnimation,
  KeyboardAvoidingScrollView,
} from "@/components/core";
import { testIds, viewTestProps } from "@/constants/test-ids";
import { useAppTheme } from "@/theme";

function SectionTitle({ title }: { title: string }) {
  return (
    <AppText variant="titleMedium" style={styles.sectionTitle}>
      {title}
    </AppText>
  );
}

function ExploreTextFieldSection() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <SectionTitle title="AppTextField" />
      <AppTextField
        value={username}
        onChangeText={setUsername}
        label="Username"
        hintText="Enter your handle"
        prefixIcon="at"
        autoCapitalize="none"
        testID={testIds.explore.usernameInput}
      />
      <View style={styles.itemGap12} />
      <AppTextField
        value={password}
        onChangeText={setPassword}
        label="Password"
        prefixIcon="lock-outline"
        obscureText
        enableVisibilityToggle
        testID={testIds.explore.passwordInput}
      />
    </>
  );
}

export default function ExploreScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const isIos = Platform.OS === "ios";

  const [isLoading, setIsLoading] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const simulateLoading = () => {
    if (isLoading) return;
    setIsLoading(true);
    loadingTimerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <View
      {...viewTestProps(testIds.explore.screen)}
      style={[styles.screen, { backgroundColor: colors.surface }]}
    >
      <KeyboardAvoidingScrollView
        {...viewTestProps(testIds.explore.scroll)}
        contentInsetAdjustmentBehavior={isIos ? "automatic" : undefined}
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: 16 + insets.left,
            paddingRight: 16 + insets.right,
            paddingBottom: isIos ? 28 : 28 + insets.bottom,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle title="Blood Simulation" />
        <BloodAnimation
          active={isFocused}
          testID={testIds.explore.bloodSim}
          chamberTestID={testIds.explore.bloodChamber}
          pulseButtonTestID={testIds.explore.bloodPulseButton}
          toggleButtonTestID={testIds.explore.bloodToggleButton}
        />

        <View style={styles.sectionGap} />
        <SectionTitle title="AppButton Variants" />
        <View style={styles.wrapRow}>
          <AppButton
            label="Filled"
            onPress={() => {}}
            testID={testIds.explore.filledButton}
          />
          <AppButton
            label="Tonal"
            variant="tonal"
            onPress={() => {}}
            testID={testIds.explore.tonalButton}
          />
          <AppButton
            label="Outlined"
            variant="outlined"
            onPress={() => {}}
            testID={testIds.explore.outlinedButton}
          />
          <AppButton
            label="Text"
            variant="text"
            onPress={() => {}}
            testID={testIds.explore.textButton}
          />
        </View>

        <View style={styles.sectionGap} />
        <SectionTitle title="Icons & States" />
        <View style={styles.wrapRow}>
          <AppButton
            label="Left Icon"
            leftIcon="plus"
            onPress={() => {}}
            testID={testIds.explore.leftIconButton}
          />
          <AppButton
            label="Right Icon"
            variant="outlined"
            rightIcon="arrow-right"
            onPress={() => {}}
            testID={testIds.explore.rightIconButton}
          />
          <AppButton
            label="Disabled"
            isDisabled
            onPress={() => {}}
            testID={testIds.explore.disabledButton}
          />
          <AppButton
            label="Tap to Load"
            variant="tonal"
            isLoading={isLoading}
            onPress={simulateLoading}
            testID={testIds.explore.loadingButton}
          />
        </View>
        <View style={styles.itemGap12} />
        <AppButton
          label="Full Width Button"
          leftIcon="check-circle-outline"
          fullWidth
          onPress={() => {}}
          testID={testIds.explore.fullWidthButton}
        />

        <View style={styles.sectionGap} />
        <SectionTitle title="AppSwitch" />
        <Pressable
          onPress={() => setNotificationsEnabled((prev) => !prev)}
          style={[
            styles.switchRow,
            {
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.outlineVariant,
            },
          ]}
        >
          <View style={styles.switchCopy}>
            <AppText variant="bodyLarge" weight="medium">
              Push Notifications
            </AppText>
            <AppText variant="bodySmall" color="onSurfaceVariant">
              {notificationsEnabled ? "Enabled" : "Disabled"}
            </AppText>
          </View>
          <AppSwitch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            testID={testIds.explore.notificationsSwitch}
            accessibilityLabel="Push Notifications"
          />
        </Pressable>

        <View style={styles.sectionGap} />
        <ExploreTextFieldSection />
      </KeyboardAvoidingScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  sectionGap: {
    height: 24,
  },
  itemGap12: {
    height: 12,
  },
  wrapRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  switchCopy: {
    flex: 1,
    gap: 2,
  },
});
