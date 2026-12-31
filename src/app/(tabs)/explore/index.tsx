import { type RelativePathString, router, useIsFocused } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppAccordion,
  AppAvatar,
  AppBadge,
  AppBadgeCount,
  AppBanner,
  AppBottomSheet,
  AppButton,
  AppCalendar,
  AppCard,
  AppCardButton,
  AppCardFooter,
  AppCardHeader,
  AppCardText,
  AppCardTitle,
  AppCheckbox,
  type AppCheckState,
  AppChip,
  AppChips,
  AppCode,
  AppComboboxSheet,
  type AppDay,
  AppDialog,
  AppDivider,
  AppEditable,
  type AppEditValue,
  AppEmptyState,
  AppIcon,
  AppIconButton,
  type AppIconName,
  AppItem,
  AppItemSwitch,
  AppItemText,
  AppItemValue,
  AppMenuSheet,
  type AppMenuItem,
  AppProgressBar,
  AppRadioGroup,
  type AppRadioOption,
  AppRating,
  AppSearch,
  AppSelect,
  AppSelectSheet,
  AppSkeleton,
  AppSkeletonGroup,
  AppSkeletonText,
  AppSlider,
  AppSortable,
  type AppSortableRow,
  AppStepper,
  AppSteps,
  AppSwitch,
  AppTabs,
  AppText,
  AppTextField,
  AppToast,
  BloodAnimation,
  dayWeekday,
  formatDayText,
  KeyboardAvoidingScrollView,
} from "@/components";
import { testIds, viewTestProps } from "@/constants/test-ids";
import {
  THEME_MODE_LABELS,
  useAppTheme,
  useThemeMode,
  withAlpha,
} from "@/theme";

const SYNC_OPTIONS: readonly AppRadioOption[] = [
  { title: "Real-time", detail: "Push updates immediately" },
  { title: "Battery saver", detail: "Sync every 15 minutes" },
  { title: "Enterprise sync", detail: "Managed devices only", disabled: true },
];

const REGION_OPTIONS: readonly AppRadioOption[] = [
  { title: "Primary" },
  { title: "Secondary" },
];

const QUALITY_OPTIONS = ["Low", "Medium", "High"] as const;
const SELECT_REGION_OPTIONS = ["US East", "EU West", "SA East"] as const;

const POKEMON_LIST = [
  { dex: "#001", name: "Bulbasaur" },
  { dex: "#004", name: "Charmander" },
  { dex: "#007", name: "Squirtle" },
  { dex: "#025", name: "Pikachu" },
  { dex: "#133", name: "Eevee" },
] as const;

const CITIES = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
  "Porto Alegre",
  "Florianópolis",
  "Fortaleza",
  "Salvador",
  "Recife",
] as const;

const STEP_TITLES = ["Address", "Payment", "Review"] as const;
const TAB_TITLES = ["Overview", "Queue", "Logs", "Locked"] as const;

const INITIAL_SORTABLE_ROWS: AppSortableRow[] = [
  { id: "a", title: "Checkpoint A" },
  { id: "b", title: "Checkpoint B" },
  { id: "c", title: "Checkpoint C" },
];

const MENU_ITEMS: readonly AppMenuItem[] = [
  { title: "Edit", icon: "pencil" },
  { title: "Share", icon: "share" },
  { title: "Archive", icon: "inbox", disabled: true },
  { title: "Delete", icon: "trash", danger: true },
];

const CALENDAR_FIRST: AppDay = { year: 2026, month: 1, day: 1 };
const CALENDAR_LAST: AppDay = { year: 2027, month: 12, day: 31 };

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
  "info",
  "circle-check",
  "triangle-alert",
  "circle-alert",
  "inbox",
  "pencil",
  "ellipsis",
  "grip-vertical",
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
        leftIcon="check"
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

function ExploreCheckboxSection({
  offline,
  onOfflineChange,
  triState,
  onTriStateChange,
  consent,
  onConsentChange,
}: {
  offline: boolean;
  onOfflineChange: (checked: boolean) => void;
  triState: AppCheckState;
  onTriStateChange: (next: AppCheckState) => void;
  consent: boolean;
  onConsentChange: (checked: boolean) => void;
}) {
  return (
    <>
      <SectionTitle title="Checkbox" />
      <AppCard paddingVertical={8} paddingHorizontal={16} gap={0}>
        <AppCheckbox
          label="Enable offline queue"
          checked={offline}
          onChange={onOfflineChange}
          testID={testIds.explore.checkboxOffline}
        />
        <AppDivider />
        <AppCheckbox
          label="Select all features (tri-state)"
          check={triState}
          onChange={() =>
            onTriStateChange(
              triState === "off" ? "part" : triState === "part" ? "on" : "off",
            )
          }
          testID={testIds.explore.checkboxPartial}
        />
        <AppDivider />
        <AppCheckbox
          label="Required consent"
          checked={consent}
          error={consent ? undefined : "Accept to continue"}
          onChange={onConsentChange}
          testID={testIds.explore.checkboxRequired}
        />
        <AppDivider />
        <AppCheckbox
          label="Locked option"
          checked
          disabled
          onChange={() => {}}
          testID={testIds.explore.checkboxLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreRadioSection({
  syncIndex,
  onSyncChange,
  regionIndex,
  onRegionChange,
}: {
  syncIndex: number;
  onSyncChange: (index: number) => void;
  regionIndex: number | null;
  onRegionChange: (index: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Radio" />
      <AppCard paddingTop={16} paddingBottom={4} gap={0}>
        <AppRadioGroup
          label="Sync frequency"
          options={SYNC_OPTIONS}
          value={syncIndex}
          onChange={onSyncChange}
          testID={testIds.explore.radioSync}
        />
      </AppCard>
      <View style={styles.itemGap12} />
      <AppCard paddingTop={16} paddingBottom={4} gap={0}>
        <AppRadioGroup
          label="Fallback region"
          options={REGION_OPTIONS}
          value={regionIndex}
          error={regionIndex === null ? "Select a region" : undefined}
          onChange={onRegionChange}
          testID={testIds.explore.radioRegion}
        />
      </AppCard>
    </>
  );
}

function ExploreStepperSection({
  retries,
  onRetriesChange,
}: {
  retries: number;
  onRetriesChange: (value: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Stepper" />
      <AppCard paddingVertical={8} paddingHorizontal={16} gap={0}>
        <AppStepper
          label="Retry attempts"
          value={retries}
          min={1}
          max={5}
          onChange={onRetriesChange}
          testID={testIds.explore.stepperRetries}
        />
        <AppDivider />
        <AppStepper
          label="Disabled stepper"
          value={2}
          min={1}
          max={5}
          disabled
          onChange={() => {}}
          testID={testIds.explore.stepperLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreSelectSection({
  qualityIndex,
  onOpenQuality,
  regionIndex,
  onOpenRegion,
}: {
  qualityIndex: number | null;
  onOpenQuality: () => void;
  regionIndex: number | null;
  onOpenRegion: () => void;
}) {
  return (
    <>
      <SectionTitle title="Select" />
      <AppSelect
        label="Stream quality"
        value={qualityIndex === null ? "" : QUALITY_OPTIONS[qualityIndex]}
        hint="Choose quality"
        onPress={onOpenQuality}
        testID={testIds.explore.selectQuality}
      />
      <View style={styles.itemGap12} />
      <AppSelect
        label="Fallback region"
        value={regionIndex === null ? "" : SELECT_REGION_OPTIONS[regionIndex]}
        hint="Choose region"
        error={regionIndex === null ? "Please select a region" : undefined}
        onPress={onOpenRegion}
        testID={testIds.explore.selectRegion}
      />
      <View style={styles.itemGap12} />
      <AppSelect
        label="Preset tier"
        value="Standard"
        disabled
        onPress={() => {}}
        testID={testIds.explore.selectDisabled}
      />
    </>
  );
}

function ExploreSearchSection({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (text: string) => void;
}) {
  const normalized = query.trim().toLowerCase();
  const hasQuery = normalized.length > 0;
  const filtered = hasQuery
    ? POKEMON_LIST.filter(
        (entry) =>
          entry.name.toLowerCase().includes(normalized) ||
          entry.dex.toLowerCase().includes(normalized),
      )
    : [];

  return (
    <>
      <SectionTitle title="Search" />
      <AppSearch
        label="Search Pokémon"
        value={query}
        onChangeText={onQueryChange}
        testID={testIds.explore.searchInput}
      />
      {hasQuery ? (
        <>
          <View style={styles.itemGap10} />
          <AppCard padding={0} gap={0}>
            {filtered.length === 0 ? (
              <View style={styles.searchRow}>
                <AppText variant="bodyMedium" color="muted">
                  No Pokémon found
                </AppText>
              </View>
            ) : (
              filtered.map((entry, idx) => (
                <View key={entry.dex}>
                  {idx > 0 ? <AppDivider inset={16} /> : null}
                  <AppItemText title={entry.name} value={entry.dex} />
                </View>
              ))
            )}
          </AppCard>
        </>
      ) : null}
      <View style={styles.itemGap10} />
      <AppSearch
        label="Search disabled"
        value=""
        disabled
        onChangeText={() => {}}
        testID={testIds.explore.searchDisabledInput}
      />
    </>
  );
}

function ExploreTextFieldSection() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("invalid-email");
  const [notes, setNotes] = useState("");
  const emailError = email.includes("@") ? "" : "Enter a valid email address";

  return (
    <>
      <SectionTitle title="TextField" />
      <AppTextField
        value={username}
        onChangeText={setUsername}
        label="Username"
        hintText="Enter your handle"
        prefixIcon="user"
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
      <View style={styles.itemGap14} />
      <AppTextField
        value={email}
        onChangeText={setEmail}
        label="Email"
        hintText="you@example.com"
        errorText={emailError}
        prefixIcon="mail"
        keyboardType="email-address"
        autoCapitalize="none"
        testID={testIds.explore.emailInput}
      />
      <View style={styles.itemGap14} />
      <AppTextField
        value={notes}
        onChangeText={setNotes}
        label="Notes (multiline)"
        hintText="Write route notes..."
        multiline
        maxLength={140}
        showCount
        testID={testIds.explore.notesInput}
      />
      <View style={styles.itemGap14} />
      <AppTextField
        value="@carlosxfelipe"
        label="Locked handle"
        prefixIcon="lock"
        enabled={false}
        testID={testIds.explore.lockedHandleInput}
      />
    </>
  );
}

function ExploreCodeSection({
  code,
  onCodeChange,
  pin,
  onPinChange,
}: {
  code: string;
  onCodeChange: (digits: string) => void;
  pin: string;
  onPinChange: (digits: string) => void;
}) {
  return (
    <>
      <SectionTitle title="Code (OTP)" />
      <AppCard gap={14}>
        <AppCode
          label="Verification code"
          value={code}
          onChangeText={onCodeChange}
          length={4}
          testID={testIds.explore.codeOtp}
        />
        <AppDivider />
        <AppCode
          label="Security PIN"
          value={pin}
          onChangeText={onPinChange}
          length={4}
          error="Code expired"
          testID={testIds.explore.codeOtpError}
        />
        <AppDivider />
        <AppCode
          label="Locked code"
          value="9042"
          onChangeText={() => {}}
          length={4}
          disabled
          testID={testIds.explore.codeOtpLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreEditableSection({
  titleEdit,
  titleWrong,
  onTitleChange,
  uniqueEdit,
  onUniqueChange,
}: {
  titleEdit: AppEditValue;
  titleWrong: boolean;
  onTitleChange: (next: AppEditValue) => void;
  uniqueEdit: AppEditValue;
  onUniqueChange: (next: AppEditValue) => void;
}) {
  const titleError = titleWrong ? "Route name cannot be empty" : undefined;
  const uniqueError =
    (uniqueEdit.draft ?? uniqueEdit.text).trim() === "Sunset Trail"
      ? "Name already in use"
      : undefined;

  return (
    <>
      <SectionTitle title="Editable" />
      <AppCard paddingVertical={8} paddingHorizontal={8} gap={6}>
        <View style={styles.editableHint}>
          <AppCardText>
            Tap a title to edit inline; clear it to test validation & undo.
          </AppCardText>
        </View>
        <AppEditable
          label="Route name"
          value={titleEdit}
          error={titleError}
          onChange={onTitleChange}
          testID={testIds.explore.editableTitle}
        />
        <AppDivider />
        <AppEditable
          label="Unique route name"
          value={uniqueEdit}
          error={uniqueError}
          onChange={onUniqueChange}
          testID={testIds.explore.editableTaken}
        />
        <AppDivider />
        <AppEditable
          label="Locked label"
          value={{ text: "Read-only title", draft: null }}
          disabled
          onChange={() => {}}
          testID={testIds.explore.editableLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreRatingSection({
  rating,
  onRatingChange,
  requiredRating,
  onRequiredRatingChange,
}: {
  rating: number;
  onRatingChange: (stars: number) => void;
  requiredRating: number;
  onRequiredRatingChange: (stars: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Rating" />
      <AppCard gap={12}>
        <AppRating
          label="Route rating"
          value={rating}
          onChange={onRatingChange}
          testID={testIds.explore.ratingScore}
        />
        <AppDivider />
        <AppRating
          label="Required rating"
          value={requiredRating}
          error={requiredRating === 0 ? "Select a rating" : undefined}
          onChange={onRequiredRatingChange}
          testID={testIds.explore.ratingError}
        />
        <AppDivider />
        <AppRating
          label="Locked rating"
          value={4}
          disabled
          onChange={() => {}}
          testID={testIds.explore.ratingLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreSliderSection({
  zoom,
  onZoomChange,
}: {
  zoom: number;
  onZoomChange: (value: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Slider" />
      <AppCard gap={12}>
        <AppSlider
          label="Map zoom"
          shown={`${zoom}%`}
          value={zoom}
          min={0}
          max={100}
          step={5}
          onChange={onZoomChange}
          testID={testIds.explore.sliderZoom}
        />
        <AppDivider />
        <AppSlider
          label="Locked zoom"
          shown="60%"
          value={60}
          min={0}
          max={100}
          step={5}
          disabled
          onChange={() => {}}
          testID={testIds.explore.sliderLocked}
        />
      </AppCard>
    </>
  );
}

function ExploreCalendarSection({
  month,
  picked,
  onTurnMonth,
  onPickDay,
}: {
  month: AppDay;
  picked: AppDay | null;
  onTurnMonth: (next: AppDay) => void;
  onPickDay: (day: AppDay) => void;
}) {
  return (
    <>
      <SectionTitle title="Calendar" />
      <AppCard gap={12}>
        <AppCalendar
          month={month}
          picked={picked}
          first={CALENDAR_FIRST}
          last={CALENDAR_LAST}
          isDayOpen={(day) => dayWeekday(day) !== 0}
          onTurnMonth={onTurnMonth}
          onPickDay={onPickDay}
          testID={testIds.explore.calendar}
        />
        {picked ? (
          <AppText variant="bodySmall" color="muted">
            {`Selected: ${formatDayText(picked)}`}
          </AppText>
        ) : null}
      </AppCard>
    </>
  );
}

function ExploreComboboxSection({
  cityIndex,
  onOpenCity,
}: {
  cityIndex: number | null;
  onOpenCity: () => void;
}) {
  return (
    <>
      <SectionTitle title="Combobox" />
      <AppSelect
        label="Destination city"
        value={cityIndex === null ? "" : CITIES[cityIndex]}
        hint="Search cities"
        onPress={onOpenCity}
        testID={testIds.explore.comboboxCity}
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

function ExploreStepsSection({
  currentStep,
  onBack,
  onNext,
}: {
  currentStep: number;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <>
      <SectionTitle title="Steps" />
      <AppCard gap={14}>
        <AppSteps
          titles={STEP_TITLES}
          current={currentStep}
          testID={testIds.explore.stepsFlow}
        />
        <View style={styles.stepsButtons}>
          <AppButton
            label="Back"
            variant="outlined"
            height={40}
            flex={1}
            isDisabled={currentStep <= 0}
            onPress={onBack}
            testID={testIds.explore.stepsBackButton}
          />
          <AppButton
            label="Next"
            variant="filled"
            height={40}
            flex={1}
            isDisabled={currentStep >= STEP_TITLES.length - 1}
            onPress={onNext}
            testID={testIds.explore.stepsNextButton}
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

function ExploreEmptyStateSection({ onCreate }: { onCreate: () => void }) {
  return (
    <>
      <SectionTitle title="Empty State" />
      <AppCard padding={0}>
        <AppEmptyState
          icon="inbox"
          title="No items yet"
          text="Use Empty State for empty lists, search results, or offline views."
          testID={testIds.explore.emptyState}
        >
          <AppButton
            label="Create item"
            variant="tonal"
            leftIcon="plus"
            height={40}
            onPress={onCreate}
            testID={testIds.explore.emptyStateActionButton}
          />
        </AppEmptyState>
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
      <AppCard bordered testID={testIds.explore.borderedCard}>
        <AppCardTitle>Bordered Card</AppCardTitle>
        <AppCardText>
          Optional 1pt border via AppCard bordered prop.
        </AppCardText>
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
      <View style={styles.itemGap12} />
      <AppCardButton
        onPress={() => {}}
        disabled
        testID={testIds.explore.disabledCardButton}
        accessibilityLabel="Disabled card button"
      >
        <AppCardTitle>Disabled Card Button</AppCardTitle>
        <AppCardText>
          Ignores taps and reports disabled accessibility state.
        </AppCardText>
      </AppCardButton>
    </>
  );
}

function ExploreItemsSection({
  alertsEnabled,
  onAlertsChange,
  onOpenDetail,
  appearanceLabel,
  onOpenAppearance,
}: {
  alertsEnabled: boolean;
  onAlertsChange: (value: boolean) => void;
  onOpenDetail: () => void;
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
          title="Detail Screen"
          detail="Minimal pushed screen example"
          onPress={onOpenDetail}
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
        <View style={[styles.itemDivider, { backgroundColor: dividerColor }]} />
        <AppItem
          title="Disabled item"
          detail="Unavailable on current plan"
          disabled
          onPress={() => {}}
          testID={testIds.explore.disabledItemRow}
        />
      </AppCard>
    </>
  );
}

function ExploreSortableSection({
  rows,
  onReorder,
}: {
  rows: readonly AppSortableRow[];
  onReorder: (nextRows: AppSortableRow[]) => void;
}) {
  return (
    <>
      <SectionTitle title="Sortable" />
      <AppSortable
        rows={rows}
        onReorder={onReorder}
        testID={testIds.explore.sortableCheckpoints}
      />
    </>
  );
}

function ExploreMenuSection({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <>
      <SectionTitle title="Menu" />
      <AppCard>
        <View style={styles.menuRow}>
          <View style={styles.menuMeta}>
            <AppCardTitle>Contextual Menu</AppCardTitle>
            <AppCardText>
              Actions sheet with normal and destructive rows.
            </AppCardText>
          </View>
          <AppIconButton
            name="ellipsis"
            accessibilityLabel="Open contextual menu"
            onPress={onOpenMenu}
            testID={testIds.explore.menuMoreButton}
          />
        </View>
      </AppCard>
    </>
  );
}

function ExploreAccordionSection({
  openIndex,
  onToggle,
}: {
  openIndex: number | null;
  onToggle: (index: number) => void;
}) {
  return (
    <>
      <SectionTitle title="Accordion" />
      <AppCard paddingVertical={4} paddingHorizontal={16} gap={0}>
        <AppAccordion
          title="How does offline sync work?"
          open={openIndex === 0}
          onToggle={() => onToggle(0)}
          testID={`${testIds.explore.accordionList}_0`}
        >
          <AppCardText>
            Edits are queued locally and flushed as soon as a connection
            returns.
          </AppCardText>
        </AppAccordion>
        <AppDivider />
        <AppAccordion
          title="Which platforms are supported?"
          open={openIndex === 1}
          onToggle={() => onToggle(1)}
          testID={`${testIds.explore.accordionList}_1`}
        >
          <AppCardText>
            Components render natively on iOS, Android, and Web from a single
            codebase.
          </AppCardText>
        </AppAccordion>
        <AppDivider />
        <AppAccordion
          title="How does theming adapt?"
          open={openIndex === 2}
          onToggle={() => onToggle(2)}
          testID={`${testIds.explore.accordionList}_2`}
        >
          <AppCardText>
            Light, Dark, and System modes update surfaces, borders, and semantic
            tones live.
          </AppCardText>
        </AppAccordion>
        <AppDivider />
        <AppAccordion
          title="Disabled section"
          open={false}
          disabled
          onToggle={() => {}}
          testID={`${testIds.explore.accordionList}_disabled`}
        />
      </AppCard>
    </>
  );
}

function ExploreTabsSection({
  activeIndex,
  onSelect,
  retries,
  offline,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  retries: number;
  offline: boolean;
}) {
  const panelText =
    activeIndex === 0
      ? `Summary view: offline queue ${offline ? "enabled" : "disabled"}, ${retries} retry attempts configured.`
      : activeIndex === 1
        ? `Queue status: ${offline ? "accepting offline entries" : "online-only mode"}.`
        : "Recent sync events appear here when background workers run.";

  return (
    <>
      <SectionTitle title="Tabs" />
      <AppCard padding={0} gap={0}>
        <AppTabs
          titles={TAB_TITLES}
          activeIndex={activeIndex}
          disabledIndices={[3]}
          onSelect={onSelect}
          testID={testIds.explore.tabsStrip}
        />
        <View style={styles.tabsPanel}>
          <AppText variant="bodyMedium" color="muted">
            {panelText}
          </AppText>
        </View>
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
          title={isWeb ? "Sheet Overlay" : "Native Bottom Sheet"}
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

function ExploreDialogSection({
  onOpenDialog,
  onOpenInfoDialog,
  onNativeAlert,
}: {
  onOpenDialog: () => void;
  onOpenInfoDialog: () => void;
  onNativeAlert: () => void;
}) {
  return (
    <>
      <SectionTitle title="Dialog" />
      <AppCard>
        <AppCardHeader
          title="Modal & Native Alert"
          subtitle="Centered modal dialog and platform alert integration."
        />
        <AppCardFooter>
          <AppButton
            label="Open Dialog"
            variant="tonal"
            height={40}
            onPress={onOpenDialog}
            testID={testIds.explore.openDialogButton}
          />
          <AppButton
            label="Info Dialog"
            variant="outlined"
            height={40}
            onPress={onOpenInfoDialog}
            testID={testIds.explore.openInfoDialogButton}
          />
          <AppButton
            label="Native Alert"
            variant="outlined"
            height={40}
            onPress={onNativeAlert}
            testID={testIds.explore.nativeAlertButton}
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
          <AppAvatar name="Maria da Graça" size={40} />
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

function ExploreBadgesSection() {
  return (
    <>
      <SectionTitle title="Badges" />
      <AppCard gap={12}>
        <View style={styles.wrapRow}>
          <AppBadge
            text="Draft"
            kind="neutral"
            testID={testIds.explore.badgeNeutral}
          />
          <AppBadge
            text="Paid"
            kind="success"
            testID={testIds.explore.badgeSuccess}
          />
          <AppBadge
            text="Pending"
            kind="warning"
            testID={testIds.explore.badgeWarning}
          />
          <AppBadge
            text="Failed"
            kind="danger"
            testID={testIds.explore.badgeDanger}
          />
        </View>
        <View style={styles.wrapRow}>
          <View style={styles.badgeCountItem}>
            <AppBadgeCount
              count={3}
              accessibilityLabel="3 unread"
              testID={testIds.explore.badgeCount}
            />
            <AppText variant="bodySmall" color="muted">
              3 unread
            </AppText>
          </View>
          <View style={styles.badgeCountItem}>
            <AppBadgeCount
              count={120}
              accessibilityLabel="120 unread"
              testID={testIds.explore.badgeOverflow}
            />
            <AppText variant="bodySmall" color="muted">
              120 unread
            </AppText>
          </View>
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
          <AppIconButton
            name="lock"
            accessibilityLabel="Locked action"
            size={22}
            disabled
            onPress={() => {}}
            testID={testIds.explore.iconButtonLocked}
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
  const [checkboxOffline, setCheckboxOffline] = useState(true);
  const [checkboxTriState, setCheckboxTriState] =
    useState<AppCheckState>("part");
  const [checkboxConsent, setCheckboxConsent] = useState(false);
  const [radioSyncIndex, setRadioSyncIndex] = useState(0);
  const [radioRegionIndex, setRadioRegionIndex] = useState<number | null>(null);
  const [stepperRetries, setStepperRetries] = useState(2);
  const [qualityIndex, setQualityIndex] = useState<number | null>(null);
  const [isQualitySheetOpen, setIsQualitySheetOpen] = useState(false);
  const [selectRegionIndex, setSelectRegionIndex] = useState<number | null>(
    null,
  );
  const [isRegionSheetOpen, setIsRegionSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpPin, setOtpPin] = useState("12");
  const [editableTitle, setEditableTitle] = useState<AppEditValue>({
    text: "Coastal Loop",
    draft: null,
  });
  const [editableTitleWrong, setEditableTitleWrong] = useState(false);
  const [editableUnique, setEditableUnique] = useState<AppEditValue>({
    text: "Sunset Trail",
    draft: null,
  });
  const [ratingScore, setRatingScore] = useState(3);
  const [ratingRequired, setRatingRequired] = useState(0);
  const [sliderZoom, setSliderZoom] = useState(45);
  const [calendarMonth, setCalendarMonth] = useState<AppDay>({
    year: 2026,
    month: 12,
    day: 1,
  });
  const [calendarPicked, setCalendarPicked] = useState<AppDay | null>(null);
  const [cityIndex, setCityIndex] = useState<number | null>(null);
  const [cityQuery, setCityQuery] = useState("");
  const [isCitySheetOpen, setIsCitySheetOpen] = useState(false);
  const [progressSteps, setProgressSteps] = useState(1);
  const [flowStep, setFlowStep] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showSkeletons, setShowSkeletons] = useState(true);
  const [cardTaps, setCardTaps] = useState(0);
  const [itemAlertsEnabled, setItemAlertsEnabled] = useState(false);
  const [sortableRows, setSortableRows] = useState<AppSortableRow[]>(
    INITIAL_SORTABLE_ROWS,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [accordionOpenIndex, setAccordionOpenIndex] = useState<number | null>(
    null,
  );
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);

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

  const handleNativeAlert = () => {
    const title = "Native Alert";
    const body = "This dialog uses the platform alert API.";
    if (Platform.OS === "web") {
      if (typeof window !== "undefined") {
        window.alert(`${title}\n\n${body}`);
      }
      setToastMessage("Native alert confirmed");
      return;
    }
    Alert.alert(title, body, [
      { text: "Cancel", style: "cancel" },
      {
        text: "OK",
        onPress: () => setToastMessage("Native alert confirmed"),
      },
    ]);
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
        <ExploreCheckboxSection
          offline={checkboxOffline}
          onOfflineChange={setCheckboxOffline}
          triState={checkboxTriState}
          onTriStateChange={setCheckboxTriState}
          consent={checkboxConsent}
          onConsentChange={setCheckboxConsent}
        />

        <View style={styles.sectionGap} />
        <ExploreRadioSection
          syncIndex={radioSyncIndex}
          onSyncChange={setRadioSyncIndex}
          regionIndex={radioRegionIndex}
          onRegionChange={setRadioRegionIndex}
        />

        <View style={styles.sectionGap} />
        <ExploreStepperSection
          retries={stepperRetries}
          onRetriesChange={setStepperRetries}
        />

        <View style={styles.sectionGap} />
        <ExploreSelectSection
          qualityIndex={qualityIndex}
          onOpenQuality={() => setIsQualitySheetOpen(true)}
          regionIndex={selectRegionIndex}
          onOpenRegion={() => setIsRegionSheetOpen(true)}
        />

        <View style={styles.sectionGap} />
        <ExploreSearchSection
          query={searchQuery}
          onQueryChange={setSearchQuery}
        />

        <View style={styles.sectionGap} />
        <ExploreTextFieldSection />

        <View style={styles.sectionGap} />
        <ExploreCodeSection
          code={otpCode}
          onCodeChange={setOtpCode}
          pin={otpPin}
          onPinChange={setOtpPin}
        />

        <View style={styles.sectionGap} />
        <ExploreEditableSection
          titleEdit={editableTitle}
          titleWrong={editableTitleWrong}
          onTitleChange={(next) => {
            const wrong = next.draft === null && next.text.length === 0;
            setEditableTitleWrong(wrong);
            setEditableTitle((prev) =>
              wrong ? { text: prev.text, draft: "" } : next,
            );
          }}
          uniqueEdit={editableUnique}
          onUniqueChange={setEditableUnique}
        />

        <View style={styles.sectionGap} />
        <ExploreRatingSection
          rating={ratingScore}
          onRatingChange={setRatingScore}
          requiredRating={ratingRequired}
          onRequiredRatingChange={setRatingRequired}
        />

        <View style={styles.sectionGap} />
        <ExploreSliderSection zoom={sliderZoom} onZoomChange={setSliderZoom} />

        <View style={styles.sectionGap} />
        <ExploreCalendarSection
          month={calendarMonth}
          picked={calendarPicked}
          onTurnMonth={setCalendarMonth}
          onPickDay={setCalendarPicked}
        />

        <View style={styles.sectionGap} />
        <ExploreComboboxSection
          cityIndex={cityIndex}
          onOpenCity={() => setIsCitySheetOpen(true)}
        />

        <View style={styles.sectionGap} />
        <ExploreProgressBarSection
          steps={progressSteps}
          onAdvance={() => {
            const next = progressSteps >= 3 ? 0 : progressSteps + 1;
            setProgressSteps(next);
            if (next === 3) {
              setToastMessage("Progress complete");
            }
          }}
        />

        <View style={styles.sectionGap} />
        <ExploreStepsSection
          currentStep={flowStep}
          onBack={() => setFlowStep((prev) => Math.max(0, prev - 1))}
          onNext={() =>
            setFlowStep((prev) => Math.min(STEP_TITLES.length - 1, prev + 1))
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
        <ExploreEmptyStateSection
          onCreate={() => setToastMessage("Item created")}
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
          onOpenDetail={() =>
            router.push("/explore/detail" as RelativePathString)
          }
          appearanceLabel={THEME_MODE_LABELS[themeMode]}
          onOpenAppearance={() => router.navigate("/profile")}
        />

        <View style={styles.sectionGap} />
        <ExploreSortableSection
          rows={sortableRows}
          onReorder={setSortableRows}
        />

        <View style={styles.sectionGap} />
        <ExploreMenuSection onOpenMenu={() => setIsMenuOpen(true)} />

        <View style={styles.sectionGap} />
        <ExploreAccordionSection
          openIndex={accordionOpenIndex}
          onToggle={(index) =>
            setAccordionOpenIndex((prev) => (prev === index ? null : index))
          }
        />

        <View style={styles.sectionGap} />
        <ExploreTabsSection
          activeIndex={activeTabIndex}
          onSelect={setActiveTabIndex}
          retries={stepperRetries}
          offline={checkboxOffline}
        />

        <View style={styles.sectionGap} />
        <ExploreBottomSheetSection onOpen={() => setIsBottomSheetOpen(true)} />

        <View style={styles.sectionGap} />
        <ExploreDialogSection
          onOpenDialog={() => setIsDialogOpen(true)}
          onOpenInfoDialog={() => setIsInfoDialogOpen(true)}
          onNativeAlert={handleNativeAlert}
        />

        <View style={styles.sectionGap} />
        <ExploreAvatarsSection />

        <View style={styles.sectionGap} />
        <ExploreBadgesSection />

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

      <AppSelectSheet
        visible={isQualitySheetOpen}
        title="Stream quality"
        options={QUALITY_OPTIONS}
        value={qualityIndex}
        onSelect={(index) => {
          setQualityIndex(index);
          setIsQualitySheetOpen(false);
        }}
        onClose={() => setIsQualitySheetOpen(false)}
        testID={testIds.explore.selectQualitySheet}
      />

      <AppSelectSheet
        visible={isRegionSheetOpen}
        title="Fallback region"
        options={SELECT_REGION_OPTIONS}
        value={selectRegionIndex}
        onSelect={(index) => {
          setSelectRegionIndex(index);
          setIsRegionSheetOpen(false);
        }}
        onClose={() => setIsRegionSheetOpen(false)}
        testID={testIds.explore.selectRegionSheet}
      />

      <AppComboboxSheet
        visible={isCitySheetOpen}
        title="Destination city"
        options={CITIES}
        value={cityIndex}
        query={cityQuery}
        onQueryChange={setCityQuery}
        onSelect={(index) => {
          setCityIndex(index);
          setIsCitySheetOpen(false);
        }}
        onClose={() => setIsCitySheetOpen(false)}
        testID={testIds.explore.comboboxCitySheet}
      />

      <AppMenuSheet
        visible={isMenuOpen}
        title="Route actions"
        items={MENU_ITEMS}
        onSelect={(index) => {
          setIsMenuOpen(false);
          const item = MENU_ITEMS[index];
          if (item) {
            setToastMessage(`${item.title} selected`);
          }
        }}
        onClose={() => setIsMenuOpen(false)}
        testID={testIds.explore.menuSheet}
      />

      <AppDialog
        visible={isDialogOpen}
        title="Confirm action?"
        body="This action updates local sync configuration and cannot be undone."
        secondaryLabel="Cancel"
        onSecondary={() => setIsDialogOpen(false)}
        primaryLabel="Confirm"
        onPrimary={() => {
          setIsDialogOpen(false);
          setToastMessage("Action confirmed");
        }}
        onDismiss={() => setIsDialogOpen(false)}
        testID={testIds.explore.dialog}
      />

      <AppDialog
        visible={isInfoDialogOpen}
        title="Release Notes"
        body="All components on Explore read directly from useAppTheme() tokens and support light and dark themes."
        primaryLabel="Got it"
        showClose
        dismissOnBackdrop
        onPrimary={() => setIsInfoDialogOpen(false)}
        onDismiss={() => setIsInfoDialogOpen(false)}
        testID={testIds.explore.infoDialog}
      />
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
  itemGap10: {
    height: 10,
  },
  itemGap12: {
    height: 12,
  },
  itemGap14: {
    height: 14,
  },
  editableHint: {
    paddingHorizontal: 12,
    paddingTop: 4,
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
    marginRight: -10,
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
  searchRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  stepsButtons: {
    flexDirection: "row",
    gap: 10,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginRight: -10,
  },
  menuMeta: {
    flex: 1,
    gap: 2,
  },
  tabsPanel: {
    padding: 16,
  },
  badgeCountItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
