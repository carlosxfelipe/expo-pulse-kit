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
    checkboxOffline: "checkbox_explore_offline",
    checkboxPartial: "checkbox_explore_partial",
    checkboxRequired: "checkbox_explore_required",
    checkboxLocked: "checkbox_explore_locked",
    radioSync: "radio_explore_sync",
    radioRegion: "radio_explore_region",
    stepperRetries: "stepper_explore_retries",
    stepperLocked: "stepper_explore_locked",
    selectQuality: "select_explore_quality",
    selectQualitySheet: "sheet_explore_quality",
    selectRegion: "select_explore_region",
    selectRegionSheet: "sheet_explore_region",
    selectDisabled: "select_explore_disabled",
    searchInput: "search_explore_input",
    searchDisabledInput: "search_explore_disabled",
    usernameInput: "input_explore_username",
    passwordInput: "input_explore_password",
    emailInput: "input_explore_email",
    notesInput: "input_explore_notes",
    lockedHandleInput: "input_explore_locked_handle",
    codeOtp: "code_explore_otp",
    codeOtpError: "code_explore_otp_error",
    codeOtpLocked: "code_explore_otp_locked",
    editableTitle: "editable_explore_title",
    editableTaken: "editable_explore_taken",
    editableLocked: "editable_explore_locked",
    ratingScore: "rating_explore_score",
    ratingError: "rating_explore_score_error",
    ratingLocked: "rating_explore_score_locked",
    sliderZoom: "slider_explore_zoom",
    sliderLocked: "slider_explore_locked",
    calendar: "calendar_explore",
    comboboxCity: "select_explore_city",
    comboboxCitySheet: "sheet_explore_city",
    progressBar: "progress_explore_sync",
    progressStepButton: "btn_explore_progress_step",
    stepsFlow: "steps_explore_flow",
    stepsBackButton: "btn_explore_steps_back",
    stepsNextButton: "btn_explore_steps_next",
    showToastButton: "btn_explore_show_toast",
    toast: "toast_explore",
    bannerNeutral: "banner_explore_neutral",
    bannerWarning: "banner_explore_warning",
    bannerWarningRetryButton: "btn_explore_banner_retry",
    bannerSuccess: "banner_explore_success",
    bannerDanger: "banner_explore_danger",
    skeletonSwitch: "switch_explore_skeleton",
    skeletonGroup: "skeleton_explore_preview",
    emptyState: "empty_explore_state",
    emptyStateActionButton: "btn_explore_empty_action",
    cardButton: "btn_explore_card",
    borderedCard: "card_explore_bordered",
    disabledCardButton: "btn_explore_card_disabled",
    itemRow: "btn_explore_item",
    itemSwitchRow: "btn_explore_item_switch_row",
    itemSwitch: "switch_explore_item",
    itemValueRow: "btn_explore_item_value",
    itemTextRow: "txt_explore_item_text",
    disabledItemRow: "btn_explore_item_disabled",
    sortableCheckpoints: "sortable_explore_checkpoints",
    menuMoreButton: "btn_explore_menu_more",
    menuSheet: "sheet_explore_menu",
    accordionList: "accordion_explore",
    tabsStrip: "tabs_explore_strip",
    openBottomSheetButton: "btn_explore_open_bottom_sheet",
    bottomSheet: "sheet_explore_bottom_sheet",
    bottomSheetCloseButton: "btn_explore_bottom_sheet_close",
    bottomSheetDoneButton: "btn_explore_bottom_sheet_done",
    openDialogButton: "btn_explore_open_dialog",
    openInfoDialogButton: "btn_explore_open_info_dialog",
    nativeAlertButton: "btn_explore_native_alert",
    dialog: "dialog_explore",
    infoDialog: "dialog_explore_info",
    avatarInitials: "avatar_explore_initials",
    avatarIcon: "avatar_explore_icon",
    badgeNeutral: "badge_explore_neutral",
    badgeSuccess: "badge_explore_success",
    badgeWarning: "badge_explore_warning",
    badgeDanger: "badge_explore_danger",
    badgeCount: "badge_explore_count",
    badgeOverflow: "badge_explore_overflow",
    iconButtonFavorite: "btn_explore_icon_favorite",
    iconButtonNotify: "btn_explore_icon_notify",
    iconButtonLocked: "btn_explore_icon_locked",
  },

  // Detail Screen
  detail: {
    screen: "screen_detail",
    scroll: "scroll_detail",
    text: "txt_detail_hello",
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
    themeBloodButton: "btn_profile_theme_blood",
    themeBlueButton: "btn_profile_theme_blue",
    themePurpleButton: "btn_profile_theme_purple",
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
