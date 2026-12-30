/**
 * Centralized registry of testIDs for automated testing.
 *
 * Naming convention (values):
 * - tab_*      -> Navigation tabs / bottom bar buttons
 * - screen_*   -> Screen root views or major containers
 * - scroll_*   -> Scrollable containers (ScrollView, FlatList)
 * - btn_*      -> Buttons and clickable items
 * - switch_*   -> Toggle switches
 * - txt_*      -> Text labels, titles and headers
 * - input_*    -> Text inputs and form fields
 * - avatar_*   -> Avatar containers
 */
export const testIds = {
  // Navigation & Tabs
  tabs: {
    home: "tab_home",
    explore: "tab_explore",
    profile: "tab_profile",
  },

  // Login Screen
  login: {
    screen: "screen_login",
    scroll: "scroll_login",
    title: "txt_login_title",
    subtitle: "txt_login_subtitle",
    emailInput: "input_login_email",
    passwordInput: "input_login_password",
    signInButton: "btn_login_sign_in",
    createAccountButton: "btn_login_create_account",
  },

  // Home Screen
  home: {
    screen: "screen_home",
    scroll: "scroll_home",
    counterText: "txt_home_counter",
    title: "txt_home_title",
    subtitle: "txt_home_subtitle",
    tapButton: "btn_home_tap",
  },

  // Explore Screen
  explore: {
    screen: "screen_explore",
    scroll: "scroll_explore",
    bloodSim: "blood_explore_sim",
    bloodChamber: "btn_explore_blood_chamber",
    bloodPulseButton: "btn_explore_blood_pulse",
    bloodToggleButton: "btn_explore_blood_toggle",
    filledButton: "btn_explore_filled",
    tonalButton: "btn_explore_tonal",
    outlinedButton: "btn_explore_outlined",
    textButton: "btn_explore_text",
    leftIconButton: "btn_explore_left_icon",
    rightIconButton: "btn_explore_right_icon",
    disabledButton: "btn_explore_disabled",
    loadingButton: "btn_explore_loading",
    fullWidthButton: "btn_explore_full_width",
    chipAll: "btn_explore_chip_all",
    chipFavorites: "btn_explore_chip_favorites",
    chipNearby: "btn_explore_chip_nearby",
    chipLocked: "btn_explore_chip_locked",
    notificationsSwitch: "switch_explore_notifications",
    usernameInput: "input_explore_username",
    passwordInput: "input_explore_password",
    progressBar: "progress_explore_sync",
    progressStepButton: "btn_explore_progress_step",
    showToastButton: "btn_explore_show_toast",
    toast: "toast_explore",
    bannerNeutral: "banner_explore_neutral",
    bannerWarning: "banner_explore_warning",
    bannerWarningRetryButton: "btn_explore_banner_retry",
    bannerSuccess: "banner_explore_success",
    bannerDanger: "banner_explore_danger",
    skeletonSwitch: "switch_explore_skeleton",
    skeletonGroup: "skeleton_explore_preview",
    cardButton: "btn_explore_card",
    itemRow: "btn_explore_item",
    itemSwitchRow: "btn_explore_item_switch_row",
    itemSwitch: "switch_explore_item",
    itemValueRow: "btn_explore_item_value",
    itemTextRow: "txt_explore_item_text",
    iconButtonFavorite: "btn_explore_icon_favorite",
    iconButtonNotify: "btn_explore_icon_notify",
    openBottomSheetButton: "btn_explore_open_bottom_sheet",
    bottomSheet: "sheet_explore_bottom_sheet",
    bottomSheetCloseButton: "btn_explore_bottom_sheet_close",
    bottomSheetDoneButton: "btn_explore_bottom_sheet_done",
    avatarInitials: "avatar_explore_initials",
    avatarIcon: "avatar_explore_icon",
  },

  // Profile Screen
  profile: {
    screen: "screen_profile",
    scroll: "scroll_profile",
    avatar: "avatar_profile",
    title: "txt_profile_title",
    description: "txt_profile_description",
    notificationsRow: "btn_profile_notifications_row",
    notificationsSwitch: "switch_profile_notifications",
    themeLightButton: "btn_profile_theme_light",
    themeDarkButton: "btn_profile_theme_dark",
    themeSystemButton: "btn_profile_theme_system",
    signOutButton: "btn_profile_sign_out",
  },
} as const;

/**
 * Helper for interactive/text elements (Pressable, TextInput, Text, Switch)
 * so E2E runners can locate them on iOS (accessibilityIdentifier/label) and
 * Android (resource-id/content-desc) without view flattening.
 */
export function testProps(id?: string, accessibilityLabel?: string) {
  if (!id) {
    return accessibilityLabel ? { accessibilityLabel } : {};
  }
  return {
    testID: id,
    accessibilityLabel: accessibilityLabel ?? id,
    collapsable: false,
  };
}

/**
 * Helper for non-interactive leaf Views that have no clickable children and
 * should appear as a single accessible element on iOS.
 */
export function leafTestProps(id?: string, accessibilityLabel?: string) {
  if (!id) {
    return accessibilityLabel ? { accessibilityLabel, accessible: true } : {};
  }
  return {
    testID: id,
    accessibilityLabel: accessibilityLabel ?? id,
    accessible: true,
    collapsable: false,
  };
}

/**
 * Helper for container Views (screens, cards) to prevent Android view
 * flattening without marking the container as a single accessible leaf (which
 * would hide child testIDs on iOS XCUITest).
 */
export function viewTestProps(id?: string) {
  if (!id) {
    return {};
  }
  return {
    testID: id,
    collapsable: false,
  };
}
