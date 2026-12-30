import { router, useIsFocused } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppAvatar,
  AppBanner,
  AppBottomSheet,
  AppButton,
  AppCard,
  AppCardButton,
  AppCardFooter,
  AppCardHeader,
  AppCardText,
  AppCardTitle,
  AppChip,
  AppChips,
  AppIcon,
  AppIconButton,
  type AppIconName,
  AppItem,
  AppItemSwitch,
  AppItemText,
  AppItemValue,
  AppProgressBar,
  AppSkeleton,
  AppSkeletonGroup,
  AppSkeletonText,
  AppSwitch,
  AppText,
  AppTextField,
  AppToast,
  BloodAnimation,
  KeyboardAvoidingScrollView,
} from "@/components";
import { testIds, viewTestProps } from "@/constants/test-ids";
import {
  THEME_MODE_LABELS,
  useAppTheme,
  useThemeMode,
  withAlpha,
} from "@/theme";

const EXPLORE_ICONS: readonly AppIconName[] = [
  "house",
  "compass",
  "user",
  "search",
  "settings",
  "map-pin",
  "plus",
  "minus",
  "arrow-right",
  "arrow-left",
  "arrow-up",
  "arrow-down",
  "chevron-right",
  "chevron-left",
  "chevron-up",
  "chevron-down",
  "check",
  "x",
  "heart",
  "heart-off",
  "star",
  "star-off",
  "bell",
  "bell-off",
  "bookmark",
  "bookmark-check",
  "lock",
  "lock-open",
  "camera",
  "camera-off",
  "download",
  "upload",
  "eye",
  "eye-off",
  "mail",
  "mail-open",
  "share",
  "trash",
  "calendar",
  "clock",
];

function SectionTitle({ title }: { title: string }) {
  return (
    <AppText
      variant="titleMedium"
      weight="semiBold"
      style={styles.sectionTitle}
    >
      {title}
    </AppText>
  );
}

function ExploreButtonsSection({
  isLoading,
  onSimulateLoading,
}: {
  isLoading: boolean;
  onSimulateLoading: () => void;
}) {
  return (
    <>
      <SectionTitle title="Button Variants" />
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
          onPress={onSimulateLoading}
          testID={testIds.explore.loadingButton}
        />
      </View>

      <View style={styles.itemGap12} />
      <AppButton
        label="Full Width Button"
        leftIcon="circle-check"
        fullWidth
        onPress={() => {}}
        testID={testIds.explore.fullWidthButton}
      />
    </>
  );
}

function ExploreChipsSection({
  selectedIndex,
  onSelect,
}: {
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Chips" />
      <AppCard>
        <AppChips>
          <AppChip
            label="All"
            selected={selectedIndex === 0}
            onPress={() => onSelect(0)}
            testID={testIds.explore.chipAll}
          />
          <AppChip
            label="Favorites"
            icon="heart"
            selected={selectedIndex === 1}
            onPress={() => onSelect(1)}
            testID={testIds.explore.chipFavorites}
          />
          <AppChip
            label="Nearby"
            icon="map-pin"
            selected={selectedIndex === 2}
            onPress={() => onSelect(2)}
            testID={testIds.explore.chipNearby}
          />
          <AppChip
            label="Locked"
            icon="lock"
            disabled
            selected={selectedIndex === 3}
            onPress={() => onSelect(3)}
            testID={testIds.explore.chipLocked}
          />
        </AppChips>
      </AppCard>
    </>
  );
}

function ExploreSwitchSection({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: (value: boolean) => void;
}) {
  return (
    <>
      <SectionTitle title="Switch" />
      <AppCard paddingHorizontal={16} paddingVertical={12}>
        <View style={styles.switchRow}>
          <Pressable
            onPress={() => onToggle(!enabled)}
            style={styles.switchLabelWrap}
          >
            <AppText variant="bodyLarge" style={styles.switchLabel}>
              {enabled ? "State: On" : "State: Off"}
            </AppText>
          </Pressable>
          <AppSwitch
            value={enabled}
            onValueChange={onToggle}
            testID={testIds.explore.notificationsSwitch}
            accessibilityLabel="Switch"
          />
        </View>
      </AppCard>
    </>
  );
}

function ExploreTextFieldSection() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <SectionTitle title="TextField" />
      <AppTextField
        value={username}
        onChangeText={setUsername}
        label="Username"
        hintText="Enter your handle"
        prefixIcon="at-sign"
        autoCapitalize="none"
        testID={testIds.explore.usernameInput}
      />
      <View style={styles.itemGap14} />
      <AppTextField
        value={password}
        onChangeText={setPassword}
        label="Password"
        prefixIcon="lock"
        obscureText
        enableVisibilityToggle
        testID={testIds.explore.passwordInput}
      />
    </>
  );
}

function ExploreProgressBarSection({
  steps,
  onAdvance,
}: {
  steps: number;
  onAdvance: () => void;
}) {
  return (
    <>
      <SectionTitle title="Progress Bar" />
      <AppCard>
        <AppProgressBar
          progress={steps / 3}
          label="Sync progress"
          testID={testIds.explore.progressBar}
        />
        <View style={styles.progressGap} />
        <View style={styles.progressRow}>
          <AppCardText>{`${steps} of 3 steps`}</AppCardText>
          <AppButton
            label={steps >= 3 ? "Reset" : "Advance"}
            variant="tonal"
            height={40}
            onPress={onAdvance}
            testID={testIds.explore.progressStepButton}
          />
        </View>
      </AppCard>
    </>
  );
}

function ExploreToastSection({ onShow }: { onShow: () => void }) {
  return (
    <>
      <SectionTitle title="Toast" />
      <AppCard>
        <AppCardHeader
          title="Floating Toast"
          subtitle="Temporary status banner anchored above bottom navigation."
        />
        <AppCardFooter>
          <AppButton
            label="Show Toast"
            leftIcon="bell"
            height={40}
            onPress={onShow}
            testID={testIds.explore.showToastButton}
          />
        </AppCardFooter>
      </AppCard>
    </>
  );
}

function ExploreBannerSection({ onRetry }: { onRetry: () => void }) {
  return (
    <>
      <SectionTitle title="Banner" />
      <AppBanner
        title="Heads Up"
        text="Neutral banner for general information."
        kind="neutral"
        testID={testIds.explore.bannerNeutral}
      />
      <View style={styles.itemGap12} />
      <AppBanner
        title="Offline Mode"
        text="Changes stay queued until the connection returns."
        kind="warning"
        testID={testIds.explore.bannerWarning}
      >
        <AppButton
          label="Retry"
          variant="outlined"
          height={40}
          onPress={onRetry}
          testID={testIds.explore.bannerWarningRetryButton}
        />
      </AppBanner>
      <View style={styles.itemGap12} />
      <AppBanner
        title="Sync Ready"
        text="All local components use your app theme palette."
        kind="success"
        testID={testIds.explore.bannerSuccess}
      />
      <View style={styles.itemGap12} />
      <AppBanner
        title="Sync Failed"
        text="Could not reach the server. Check your connection."
        kind="danger"
        testID={testIds.explore.bannerDanger}
      />
    </>
  );
}

function ExploreSkeletonSection({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: (value: boolean) => void;
}) {
  return (
    <>
      <SectionTitle title="Skeleton" />
      <AppCard>
        <View style={styles.skeletonToggleRow}>
          <View style={styles.skeletonCopy}>
            <AppCardTitle>Loading Placeholder</AppCardTitle>
            <AppCardText>Pulsing loading preview</AppCardText>
          </View>
          <AppSwitch
            value={visible}
            onValueChange={onToggle}
            testID={testIds.explore.skeletonSwitch}
            accessibilityLabel="Show skeleton"
          />
        </View>
        {visible ? (
          <>
            <View style={styles.itemGap12} />
            <AppSkeletonGroup
              label="Loading preview"
              testID={testIds.explore.skeletonGroup}
            >
              <View style={styles.skeletonPreviewRow}>
                <AppSkeleton width={48} height={48} radius={10} />
                <View style={styles.skeletonLines}>
                  <AppSkeletonText lines={2} />
                </View>
              </View>
            </AppSkeletonGroup>
          </>
        ) : null}
      </AppCard>
    </>
  );
}

function ExploreCardsSection({
  cardTaps,
  onCardPress,
}: {
  cardTaps: number;
  onCardPress: () => void;
}) {
  const tapMessage =
    cardTaps === 0
      ? "Tap anywhere on this card to count."
      : cardTaps === 1
        ? "Pressed once."
        : `Pressed ${cardTaps} times.`;

  return (
    <>
      <SectionTitle title="Cards" />
      <AppCard>
        <AppCardHeader
          title="Card Component"
          subtitle="Header, body text, and wrapping footer actions"
        />
        <AppCardFooter>
          <AppButton label="Confirm" height={40} onPress={() => {}} />
          <AppButton
            label="Secondary"
            variant="tonal"
            height={40}
            onPress={() => {}}
          />
        </AppCardFooter>
      </AppCard>
      <View style={styles.itemGap12} />
      <AppCardButton
        onPress={onCardPress}
        testID={testIds.explore.cardButton}
        accessibilityLabel="Interactive card button"
      >
        <AppCardTitle>Interactive Card</AppCardTitle>
        <AppCardText>{tapMessage}</AppCardText>
      </AppCardButton>
    </>
  );
}

function ExploreItemsSection({
  alertsEnabled,
  onAlertsChange,
  onOpenSheet,
  appearanceLabel,
  onOpenAppearance,
}: {
  alertsEnabled: boolean;
  onAlertsChange: (value: boolean) => void;
  onOpenSheet: () => void;
  appearanceLabel: string;
  onOpenAppearance: () => void;
}) {
  const { colors } = useAppTheme();
  const dividerColor = withAlpha(colors.onSurface, 0.1);

  return (
    <>
      <SectionTitle title="Items" />
      <AppCard padding={0} gap={0}>
        <AppItem
          title="Explore Item"
          detail="Action row with trailing chevron"
          onPress={onOpenSheet}
          testID={testIds.explore.itemRow}
        />
        <View style={[styles.itemDivider, { backgroundColor: dividerColor }]} />
        <AppItemSwitch
          title="Item switch"
          detail="Toggles alert state"
          value={alertsEnabled}
          onValueChange={onAlertsChange}
          testID={testIds.explore.itemSwitchRow}
          switchTestID={testIds.explore.itemSwitch}
        />
        <View style={[styles.itemDivider, { backgroundColor: dividerColor }]} />
        <AppItemValue
          title="Appearance"
          value={appearanceLabel}
          onPress={onOpenAppearance}
          testID={testIds.explore.itemValueRow}
        />
        <View style={[styles.itemDivider, { backgroundColor: dividerColor }]} />
        <AppItemText
          title="App version"
          value="1.0.0"
          testID={testIds.explore.itemTextRow}
        />
      </AppCard>
    </>
  );
}

function ExploreBottomSheetSection({ onOpen }: { onOpen: () => void }) {
  const isWeb = Platform.OS === "web";

  return (
    <>
      <SectionTitle title="Bottom Sheet" />
      <AppCard>
        <AppCardHeader
          title={isWeb ? "Sheet Overlay" : "Bottom Sheet"}
          subtitle="Half-height sheet with dimmed backdrop, grabber, themed surfaces, and scrollable body."
        />
        <AppCardFooter>
          <AppButton
            label="Open Bottom Sheet"
            leftIcon="arrow-up"
            height={40}
            onPress={onOpen}
            testID={testIds.explore.openBottomSheetButton}
          />
        </AppCardFooter>
      </AppCard>
    </>
  );
}

function ExploreAvatarsSection() {
  const { colors } = useAppTheme();

  return (
    <>
      <SectionTitle title="Avatars" />
      <AppCard>
        <View style={styles.avatarsRow}>
          <AppAvatar
            name="Carlos Felipe"
            size={48}
            testID={testIds.explore.avatarInitials}
          />
          <AppAvatar name="Maria Isabelle" size={40} />
          <AppAvatar
            name="Profile"
            size={40}
            icon="user"
            testID={testIds.explore.avatarIcon}
          />
          <AppAvatar
            name="Favorites"
            size={36}
            icon="heart"
            backgroundColor={colors.primary}
            textColor={colors.onPrimary}
          />
        </View>
      </AppCard>
    </>
  );
}

function ExploreIconsSection({
  alertsEnabled,
  onToggleAlerts,
  onShowToast,
}: {
  alertsEnabled: boolean;
  onToggleAlerts: () => void;
  onShowToast: () => void;
}) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const [gridWidth, setGridWidth] = useState(() =>
    Math.max(windowWidth - insets.left - insets.right - 64, 220),
  );

  const gap = 10;
  const cols =
    gridWidth >= 960
      ? 20
      : gridWidth >= 580
        ? 10
        : gridWidth >= 440
          ? 8
          : gridWidth >= 250
            ? 5
            : 4;
  const tileWidth = (gridWidth - 0.5 - gap * (cols - 1)) / cols;
  const tileHeight = Math.min(tileWidth, 50);

  return (
    <>
      <SectionTitle title="Icons" />
      <AppCard>
        <View style={styles.iconActionsRow}>
          <View style={styles.iconActionsMeta}>
            <AppCardTitle>Icon Buttons</AppCardTitle>
            <AppCardText>48pt accessible icon targets</AppCardText>
          </View>
          <AppIconButton
            name={alertsEnabled ? "check" : "heart"}
            accessibilityLabel="Toggle alerts"
            size={22}
            onPress={onToggleAlerts}
            testID={testIds.explore.iconButtonFavorite}
          />
          <AppIconButton
            name="bell"
            accessibilityLabel="Show toast"
            size={22}
            onPress={onShowToast}
            testID={testIds.explore.iconButtonNotify}
          />
        </View>
        <View
          style={[
            styles.iconDivider,
            { backgroundColor: withAlpha(colors.onSurface, 0.1) },
          ]}
        />
        <View
          onLayout={(event) => {
            const nextWidth = event.nativeEvent.layout.width;
            if (nextWidth > 0) {
              setGridWidth(nextWidth);
            }
          }}
          style={[styles.iconGrid, { gap }]}
        >
          {EXPLORE_ICONS.map((name) => (
            <View
              key={name}
              style={[
                styles.iconTile,
                {
                  width: tileWidth,
                  height: tileHeight,
                  backgroundColor: colors.surfaceContainerHigh,
                },
              ]}
            >
              <AppIcon name={name} size={20} color={colors.onSurface} />
            </View>
          ))}
        </View>
      </AppCard>
    </>
  );
}

export default function ExploreScreen() {
  const { colors } = useAppTheme();
  const { themeMode } = useThemeMode();
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const isIos = Platform.OS === "ios";

  const [isLoading, setIsLoading] = useState(false);
  const [selectedChip, setSelectedChip] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [progressSteps, setProgressSteps] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showSkeletons, setShowSkeletons] = useState(true);
  const [cardTaps, setCardTaps] = useState(0);
  const [itemAlertsEnabled, setItemAlertsEnabled] = useState(false);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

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
        <ExploreButtonsSection
          isLoading={isLoading}
          onSimulateLoading={simulateLoading}
        />

        <View style={styles.sectionGap} />
        <ExploreChipsSection
          selectedIndex={selectedChip}
          onSelect={setSelectedChip}
        />

        <View style={styles.sectionGap} />
        <ExploreSwitchSection
          enabled={notificationsEnabled}
          onToggle={setNotificationsEnabled}
        />

        <View style={styles.sectionGap} />
        <ExploreTextFieldSection />

        <View style={styles.sectionGap} />
        <ExploreProgressBarSection
          steps={progressSteps}
          onAdvance={() =>
            setProgressSteps((prev) => (prev >= 3 ? 0 : prev + 1))
          }
        />

        <View style={styles.sectionGap} />
        <ExploreToastSection
          onShow={() => setToastMessage("Changes saved cleanly.")}
        />

        <View style={styles.sectionGap} />
        <ExploreBannerSection
          onRetry={() => setToastMessage("Changes saved cleanly.")}
        />

        <View style={styles.sectionGap} />
        <ExploreSkeletonSection
          visible={showSkeletons}
          onToggle={setShowSkeletons}
        />

        <View style={styles.sectionGap} />
        <ExploreCardsSection
          cardTaps={cardTaps}
          onCardPress={() => setCardTaps((prev) => prev + 1)}
        />

        <View style={styles.sectionGap} />
        <ExploreItemsSection
          alertsEnabled={itemAlertsEnabled}
          onAlertsChange={setItemAlertsEnabled}
          onOpenSheet={() => setIsBottomSheetOpen(true)}
          appearanceLabel={THEME_MODE_LABELS[themeMode]}
          onOpenAppearance={() => router.navigate("/profile")}
        />

        <View style={styles.sectionGap} />
        <ExploreBottomSheetSection onOpen={() => setIsBottomSheetOpen(true)} />

        <View style={styles.sectionGap} />
        <ExploreAvatarsSection />

        <View style={styles.sectionGap} />
        <ExploreIconsSection
          alertsEnabled={itemAlertsEnabled}
          onToggleAlerts={() => setItemAlertsEnabled((prev) => !prev)}
          onShowToast={() => setToastMessage("Changes saved cleanly.")}
        />
      </KeyboardAvoidingScrollView>

      <AppToast
        message={toastMessage}
        onDismiss={() => setToastMessage(null)}
        testID={testIds.explore.toast}
      />

      <AppBottomSheet
        visible={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        title="Bottom Sheet"
        testID={testIds.explore.bottomSheet}
        closeButtonTestID={testIds.explore.bottomSheetCloseButton}
      >
        <AppText variant="bodyMedium" color="onSurfaceVariant">
          Half-height sheet overlay with dimmed backdrop, grabber, themed
          surfaces, and scrollable body.
        </AppText>
        <AppButton
          label="Done"
          fullWidth
          height={44}
          onPress={() => setIsBottomSheetOpen(false)}
          testID={testIds.explore.bottomSheetDoneButton}
        />
      </AppBottomSheet>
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
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  sectionGap: {
    height: 24,
  },
  itemGap12: {
    height: 12,
  },
  itemGap14: {
    height: 14,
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
  },
  switchLabelWrap: {
    flex: 1,
    paddingVertical: 4,
  },
  switchLabel: {
    fontSize: 16,
    lineHeight: 22,
  },
  itemDivider: {
    height: 1,
    marginHorizontal: 16,
  },
  progressGap: {
    height: 8,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  skeletonToggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  skeletonCopy: {
    flex: 1,
    gap: 2,
  },
  skeletonPreviewRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  skeletonLines: {
    flex: 1,
  },
  avatarsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  iconActionsMeta: {
    flex: 1,
    gap: 2,
  },
  iconDivider: {
    height: 1,
    marginVertical: 12,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  iconTile: {
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});
