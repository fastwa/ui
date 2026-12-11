# Coverage audit: conversation core

Every `*.react` module in the capture outside calls, communities and settings (see [coverage-audit.md](coverage-audit.md)), excluding icons, illustrations and lazy `*Loadable` bodies: 1,658 modules.

| Status | Count |
|---|---|
| Ported (module cited in kit source) | 31 |
| Area covered by a kit component (matched by name; **not verified module by module**) | 856 |
| Not ported / unreviewed | 164 |
| No own UI: primitives, layout, hooks, handlers, infra | 144 |
| Out of scope: Business, payments, Channels, AI, login/pairing | 463 |

The "area covered" column is a keyword match from module name to the kit file that renders that area (for example every `*Emoji*` module to `emoji-picker.tsx`). It says where a module would live, not that its every state is reproduced. Each area still needs the per-module pass done for calls, communities and settings.

## Not ported / unreviewed

Many are icons, layout helpers or Business-adjacent; they have not been triaged one by one yet.

- [ ] `WAWebAcp2SendFailIcon`
- [ ] `WAWebAcp2SendFailView`
- [ ] `WAWebAppDownloadScreen`
- [ ] `WAWebBar`
- [ ] `WAWebBetaIcon`
- [ ] `WAWebBroadcastDeliveringLabel`
- [ ] `WAWebBroadcastDeliveringLabelView`
- [ ] `WAWebBroadcastMeta`
- [ ] `WAWebBroadcastName`
- [ ] `WAWebCarousel`
- [ ] `WAWebChatIcons`
- [ ] `WAWebChatLisFunctionalPageNav`
- [ ] `WAWebCommonQuantityControls`
- [ ] `WAWebComplianceInfo`
- [ ] `WAWebCopyPasteCopyable`
- [ ] `WAWebCopyPasteCopyableArea`
- [ ] `WAWebDashes`
- [ ] `WAWebDefenseModeLockedInterstitial`
- [ ] `WAWebDesktopUpsellWASquareIcon`
- [ ] `WAWebDragAndDrop`
- [ ] `WAWebEmptyOrgChatCard`
- [ ] `WAWebEmptyState`
- [ ] `WAWebEmptyStateActionTile`
- [ ] `WAWebEmptyStateModule`
- [ ] `WAWebEventPreviewBlock`
- [ ] `WAWebFacePile`
- [ ] `WAWebFailIcon`
- [ ] `WAWebFavicon`
- [ ] `WAWebFilledIcon`
- [ ] `WAWebFlatList`
- [ ] `WAWebFlex`
- [ ] `WAWebFlexBox`
- [ ] `WAWebFlexItem`
- [ ] `WAWebGiphyIcon`
- [ ] `WAWebHatchApprovalReviewEntry`
- [ ] `WAWebHatchBackgroundApprovalBar`
- [ ] `WAWebHatchBrowserTaskCard`
- [ ] `WAWebHdMark`
- [ ] `WAWebHeader`
- [ ] `WAWebHeaderBusinessState`
- [ ] `WAWebHelpItemIcon`
- [ ] `WAWebHeroInteraction`
- [ ] `WAWebIcPresentationIcon`
- [ ] `WAWebIcSpreadsheetIcon`
- [ ] `WAWebIdleComponent`
- [ ] `WAWebImg`
- [ ] `WAWebInAppSignupPromptHeader`
- [ ] `WAWebInstantStackRow`
- [ ] `WAWebInteractiveBloksWidget`
- [ ] `WAWebJsxSerializer`
- [ ] `WAWebKlipyIcon`
- [ ] `WAWebL10NEnumeration`
- [ ] `WAWebLabelColorPanel`
- [ ] `WAWebLabels`
- [ ] `WAWebLeadSublistRows`
- [ ] `WAWebLegacyEventDetailsFromList`
- [ ] `WAWebListIcon`
- [ ] `WAWebListIconStacked`
- [ ] `WAWebListItem`
- [ ] `WAWebListSuggestionsPanel`
- [ ] `WAWebLogoYoutubeIcon`
- [ ] `WAWebMain`
- [ ] `WAWebManageAddItemCta`
- [ ] `WAWebMap`
- [ ] `WAWebMapPlaceholderIcon`
- [ ] `WAWebMastercardLogoIcon`
- [ ] `WAWebMentionsPluginResult`
- [ ] `WAWebMoveResizeComponent`
- [ ] `WAWebMoveResizeDragArea`
- [ ] `WAWebMoveResizeResizers`
- [ ] `WAWebMultiStepFormPanel`
- [ ] `WAWebMuteRow`
- [ ] `WAWebName`
- [ ] `WAWebNewChatMenuBarItem`
- [ ] `WAWebObjectFit`
- [ ] `WAWebOrgForwardSectionHeader`
- [ ] `WAWebOrgIcon`
- [ ] `WAWebPDFNContentElement`
- [ ] `WAWebPDFNSanitizedSvg`
- [ ] `WAWebPasscodeRemoval`
- [ ] `WAWebPasscodeSetup`
- [ ] `WAWebPathfinder`
- [ ] `WAWebPathfinderHeldBackScope`
- [ ] `WAWebPathfinderLifecycleOwner`
- [ ] `WAWebPersonRow`
- [ ] `WAWebPhoneNumberCaptureFields`
- [ ] `WAWebPinNotches`
- [ ] `WAWebPnhSelfDisplayName`
- [ ] `WAWebPopoverArrow`
- [ ] `WAWebProxied`
- [ ] `WAWebPtvDownloadState`
- [ ] `WAWebQRCode`
- [ ] `WAWebQuickActionSection`
- [ ] `WAWebQuickPromotionSanitize`
- [ ] `WAWebQuickRepliesPluginResult`
- [ ] `WAWebRegister`
- [ ] `WAWebRenderEventCreationPreviewIcon`
- [ ] `WAWebRenderQuarantinedPreviewIcon`
- [ ] `WAWebRenderSharableEventInvitePreviewIcon`
- [ ] `WAWebRichResponseContentItemsCarouselFragment`
- [ ] `WAWebRichResponseFragment`
- [ ] `WAWebRichResponseTextFragment`
- [ ] `WAWebRichResponseUnknownFragment`
- [ ] `WAWebRollerCounter`
- [ ] `WAWebRound`
- [ ] `WAWebRoundShape`
- [ ] `WAWebRow`
- [ ] `WAWebScheduledChatPreview`
- [ ] `WAWebScreenshotUpload`
- [ ] `WAWebSectionHeader`
- [ ] `WAWebShape`
- [ ] `WAWebShapeIcon`
- [ ] `WAWebSharableEventInviteActionList`
- [ ] `WAWebSharableEventInviteCover`
- [ ] `WAWebSharableEventInviteCoverFrame`
- [ ] `WAWebShortcakeCodeMatching`
- [ ] `WAWebShortcakeWaitingForPhone`
- [ ] `WAWebSolidColorGrid`
- [ ] `WAWebSolidColorSwatch`
- [ ] `WAWebSquircleIcon`
- [ ] `WAWebSquircleStroke`
- [ ] `WAWebStartup`
- [ ] `WAWebStateHoc_DEPRECATED`
- [ ] `WAWebStockWallpaperLayer`
- [ ] `WAWebStrictMode`
- [ ] `WAWebSuggestedLists`
- [ ] `WAWebSupportCarouselChevronBtn`
- [ ] `WAWebSupportOfflinePopUp`
- [ ] `WAWebTPDummy`
- [ ] `WAWebTag`
- [ ] `WAWebTailInIcon`
- [ ] `WAWebTeeLockNameRow`
- [ ] `WAWebTempBanScreen`
- [ ] `WAWebTenorIcon`
- [ ] `WAWebTextLineClamp`
- [ ] `WAWebTimerHoc_DEPRECATED`
- [ ] `WAWebTriangle`
- [ ] `WAWebUimUie`
- [ ] `WAWebUimUieItem`
- [ ] `WAWebUnmountSignalHoc_DEPRECATED`
- [ ] `WAWebVersionInfo`
- [ ] `WAWebViewOnceSunset`
- [ ] `WAWebViewRepliesLabel`
- [ ] `WAWebWaChatPsaIcon`
- [ ] `WAWebWaLogoIcon`
- [ ] `WAWebWaWordmarkIcon`
- [ ] `WAWebWallpaperColorGrid`
- [ ] `WAWebWhatsAppAppIcon`
- [ ] `WAWebWindowsScalingControl`
- [ ] `WAWebWorkDirectory`
- [ ] `WAWebYoutube`
- [ ] `WDSActionListItem`
- [ ] `WDSBasicListItem`
- [ ] `WDSBullet`
- [ ] `WDSBulletList`
- [ ] `WDSContextualLayer`
- [ ] `WDSListItemPopoutAddOn`
- [ ] `WDSMenuBarItem`
- [ ] `WDSSvgComponentBase`
- [ ] `WDSTextLayout`
- [ ] `WDSTextListItem`
- [ ] `WebPressable`
- [ ] `WebView`
- [ ] `WebViewHideable`

## Ported

- [x] `BaseTooltip`
- [x] `WAWebChat`
- [x] `WAWebChatCell`
- [x] `WAWebChatContextMenuItemEditList`
- [x] `WAWebChatLockCodeModal`
- [x] `WAWebChatLockedEntryPoint`
- [x] `WAWebChatThemeAllStep`
- [x] `WAWebChatThemeColorStep`
- [x] `WAWebChatThemeDoodleToggleRow`
- [x] `WAWebChatThemeDrawer`
- [x] `WAWebChatThemeGrid`
- [x] `WAWebChatThemeMainStep`
- [x] `WAWebChatThemePreviewChip`
- [x] `WAWebChatThemeSolidColorStep`
- [x] `WAWebChatThemeWallpaperGrid`
- [x] `WAWebChatThemeWallpaperStep`
- [x] `WAWebCheckBox`
- [x] `WAWebCheckBoxRound`
- [x] `WAWebGroupChatProfilePicture`
- [x] `WAWebMessageLargeEmoji`
- [x] `WAWebMessageMultiEmoji`
- [x] `WAWebMessageStaticSingleEmoji`
- [x] `WAWebPopover`
- [x] `WAWebReactionDetailsList`
- [x] `WAWebReactionDetailsListItem`
- [x] `WAWebReactionDetailsPane`
- [x] `WAWebSpoiler`
- [x] `WAWebStatusImageRing`
- [x] `WDSActionTile`
- [x] `WDSActionTileGroup`
- [x] `WDSShortcut`

## Area covered by a kit component

### message-bubble.tsx (102)

`WAWebA2uiInteractiveBubble`, `WAWebAGMSignupMessage`, `WAWebAddOnBubble`, `WAWebAutomatedGreetingMessageText`, `WAWebChatGroupSafetyCheckedMessagePreview`, `WAWebChatGroupSuspendedMessagePreview`, `WAWebChatMessage`, `WAWebChatMsgSymbol`, `WAWebConversation`, `WAWebConversationBackground`, `WAWebConversationLoadMoreMessages`, `WAWebConversationMsgs`, `WAWebConversationMsgsMenuV2`, `WAWebConversationPanel`, `WAWebConversationPanelMultiSelectBar`, `WAWebConversationPreview`, `WAWebConversationSpam`, `WAWebEventsMessageComponent`, `WAWebFailedMessageEditResendModal`, `WAWebFailedMessageModal`, `WAWebGroupHistorySendMessagesModal`, `WAWebGroupsV4InviteMsg`, `WAWebInteractiveBubble`, `WAWebInteractiveMessageCarousel`, `WAWebMeTabSpeechBubble`, `WAWebMessageAIContentLabel`, `WAWebMessageAuthor`, `WAWebMessageBubbleHiddenText`, `WAWebMessageButtons`, `WAWebMessageCheckbox`, `WAWebMessageCiphertext`, `WAWebMessageCommunityCard`, `WAWebMessageCommunityEmptySubgroupWelcome`, `WAWebMessageCommunityEmptySubgroupWelcomeTitle`, `WAWebMessageCommunityGeneralChatWelcome`, `WAWebMessageCommunityGeneralChatWelcomeTitle`, `WAWebMessageCommunitySubgroupWelcome`, `WAWebMessageCommunitySubgroupWelcomeTitle`, `WAWebMessageCommunityWelcomeAdmin`, `WAWebMessageCommunityWelcomeAdminTitle`, `WAWebMessageCommunityWelcomeMember`, `WAWebMessageCommunityWelcomeMemberTitle`, `WAWebMessageCommunityWelcomeSubgroup`, `WAWebMessageComponent`, `WAWebMessageContentBox`, `WAWebMessageDisclaimerText`, `WAWebMessageEditActionsModal`, `WAWebMessageEditModal`, `WAWebMessageEditMsgPreview`, `WAWebMessageForwardedIndicator`, `WAWebMessageHistoryBundleMessage`, `WAWebMessageHistoryNoticeMessage`, `WAWebMessageHoverBar`, `WAWebMessageList`, `WAWebMessageLiveLocation`, `WAWebMessageLocation`, `WAWebMessageMeta`, `WAWebMessageMultiVcard`, `WAWebMessagePaidPartnershipDisclaimerText`, `WAWebMessagePicture`, `WAWebMessageQuarantined`, `WAWebMessageRow`, `WAWebMessageText`, `WAWebMessageTextBody`, `WAWebMessageTextBubble`, `WAWebMessageTopIndicatorText`, `WAWebMessageVcard`, `WAWebMessageViaAdIndicator`, `WAWebMessageViewOnce`, `WAWebMsgFailIcon`, `WAWebMsgPreview`, `WAWebMsgSendFailIcon`, `WAWebNewChatMsgCappingSendFailIcon`, `WAWebOversizedMessage`, `WAWebPinMessageModal`, `WAWebQuotaUpsellBubble`, `WAWebReportMsgPopup`, `WAWebReportedMsg`, `WAWebRichResponseMessage`, `WAWebSagaMessageMarker`, `WAWebScheduleMessageButton`, `WAWebScheduledMsgLimitDialog`, `WAWebScheduledMsgsReviewText`, `WAWebSharableEventInviteBubbleBody`, `WAWebSharableEventInviteMessageComponent`, `WAWebSplitMessageInteractions`, `WAWebSplitMessageMenuContent`, `WAWebSplitMessageSelectionCheckbox`, `WAWebSplitMessageTail`, `WAWebStarredMsg`, `WAWebStarredMsgTitle`, `WAWebTextBubble`, `WAWebTextBubbleActionButtons`, `WAWebTextBubbleAuthorAnnotation`, `WAWebTextBubbleChevron`, `WAWebTextBubbleContent`, `WAWebTextBubbleFailIcon`, `WAWebTextBubbleMeta`, `WAWebTextBubbleRow`, `WAWebTrackableMessageComponent`, `WAWebUnifiedResponseBubble`, `WAWebUprMessage`

### contact-picker.tsx (78)

`WAWebBlockContactDialogV2`, `WAWebBlockContactPopup`, `WAWebCAPIGroupAboutModal`, `WAWebChatContact`, `WAWebCompactSelectionRow`, `WAWebContactEditAddInfoButtons`, `WAWebContactPhoneNumberField`, `WAWebContactPhoneNumberFields`, `WAWebContactPhoneNumberReadOnlyField`, `WAWebContactViewer`, `WAWebContactsModal`, `WAWebCountrySelect`, `WAWebCountrySelectField`, `WAWebCountrySelectorPopup`, `WAWebDeleteContactPopup`, `WAWebDeleteSelectedChatsPopup`, `WAWebExistingGroupPermissionsContent`, `WAWebExitAndDeleteGroupDialogV2`, `WAWebExitAndDeleteGroupPopup`, `WAWebFailedToSaveContactPopup`, `WAWebGroupAddResultDialogs`, `WAWebGroupAdminSelection`, `WAWebGroupCatchUpButton`, `WAWebGroupHistoryNewMemberAddDialog`, `WAWebGroupHistoryNewMemberToggleRow`, `WAWebGroupHistoryParticipantAvatarRow`, `WAWebGroupHistoryPostJoinConfirmPopup`, `WAWebGroupHistorySelectModalFooter`, `WAWebGroupInviteFailureDialog`, `WAWebGroupInviteLockModal`, `WAWebGroupInviteeList`, `WAWebGroupJoinModalBase`, `WAWebGroupMembershipFormJoinStep`, `WAWebGroupMembershipFormPermissionsRow`, `WAWebGroupMembershipFormPermissionsRowText`, `WAWebGroupSafetyToolsModal`, `WAWebGroupsModal`, `WAWebLeaveAndReportGroupModal`, `WAWebLeaveAndReportGroupModalV2`, `WAWebLimitSharingBlockedDueToAIGroup`, `WAWebLoadingPhotoPicker`, `WAWebMemberLabelComponents`, `WAWebMemberLabelCreateUpdateModalPreview`, `WAWebMembersRemovedAlert`, `WAWebMixedMultiSelectBar`, `WAWebMultiSelectContactList`, `WAWebMultiSelectDdm`, `WAWebMultiSelectListHotKeys`, `WAWebMultiSkinTonePicker`, `WAWebNameGroupModal`, `WAWebOpenGroupEmailInvites`, `WAWebOrgMemberOfText`, `WAWebOutContactInviteButton`, `WAWebOutContactInviteConfirmDialog`, `WAWebOutContactInviteFailureDialog`, `WAWebOutContactSmsInviteConfirmModal`, `WAWebParticipantsList`, `WAWebPerformantSelect`, `WAWebPowerAdminHubNavBarItem`, `WAWebPsaBlockContactPopup`, `WAWebRenderGroupInvitePreviewIcon`, `WAWebReportContactDialogV2`, `WAWebReportContactPopup`, `WAWebReportGroupDialogV2`, `WAWebReportGroupPopup`, `WAWebReportToAdminPopup`, `WAWebSelect`, `WAWebSelectAllMenuBarItem`, `WAWebSelectButton`, `WAWebSelectContactsExceptModal`, `WAWebSelectModal`, `WAWebSelectModalFooter`, `WAWebSuspendedGroupModal`, `WAWebSuspendedGroupModalV2`, `WAWebUnblockContactDialogV2`, `WAWebUnjoinedGroupsModal`, `WAWebUnknownContactSection`, `WDSButtonGroup`

### system-message.tsx / alert-banner.tsx / toast.tsx (73)

`WAWebAccountTakeOverBanner`, `WAWebActionToast`, `WAWebAfterReadNux`, `WAWebBanner`, `WAWebBrigadingButterBar`, `WAWebButterbar`, `WAWebCagEventsAwarenessBanner`, `WAWebChatAssignmentNux`, `WAWebChatButterbar`, `WAWebChatUnreadAnnotation`, `WAWebConversationBanner`, `WAWebConversationNewBanner`, `WAWebConversationPanelBanner`, `WAWebCoolOffNuxBanner`, `WAWebDesktopUpsellQRCodeSlimBanner`, `WAWebDivider`, `WAWebE2EInfoModal`, `WAWebE2EInfoModalV2`, `WAWebEphemeralAfterReadKicNux`, `WAWebEphemeralKicNux`, `WAWebEphemeralNux`, `WAWebErrorTooltip`, `WAWebEventDateBlock`, `WAWebGroupDescriptionBanner`, `WAWebHatchApprovalBanner`, `WAWebKicNux`, `WAWebLocaleManualUpdateButterbar`, `WAWebLoggedOutBanner`, `WAWebLogoutReasonBanner`, `WAWebMacBetaUpsellToastbar`, `WAWebManagedAccountBanner`, `WAWebMentionAllNuxModal`, `WAWebMessageCommunityGeneralChatAutoAddDisabledNotification`, `WAWebMessageDateMarker`, `WAWebMessageGroupNotification`, `WAWebMessageHistoryBundleInfoNotification`, `WAWebMessageNotification`, `WAWebMessageNotificationCallLog`, `WAWebMessageStickyDateMarker`, `WAWebMessageUnread`, `WAWebNativeContactsNuxPopup`, `WAWebNoticeButterbar`, `WAWebNuxBannerText`, `WAWebNuxBanners`, `WAWebNuxCoachmark`, `WAWebOfflineButterbar`, `WAWebOfflineProgressButterbar`, `WAWebOfflineResumeProgressToastbar`, `WAWebOpenEphemeralKicNux`, `WAWebPinnedMessagesBanner`, `WAWebPinnedMessagesBannerBody`, `WAWebPrimaryButterbar`, `WAWebReportToAdminNewReportBanner`, `WAWebResumeButterbar`, `WAWebSubgroupSuggestionsBanner`, `WAWebTeeChatNotAvailableOnWebBanner`, `WAWebToast`, `WAWebToastbar`, `WAWebTooltip`, `WAWebUimUieTooltip`, `WDSBanner`, `WDSDatePicker`, `WDSDatePickerCalendarHeader`, `WDSDatePickerFooter`, `WDSDatePickerMonthYearTakeover`, `WDSDatePickerPopover`, `WDSDatePickerTextFieldTrigger`, `WDSDatePickerTrigger`, `WDSSectionDivider`, `WDSToast`, `WDSToastElements`, `WDSToastListDeferred`, `WDSTooltip`

### side-panel.tsx (67)

`WAWebAcp2Drawer`, `WAWebAcp2DrawerView`, `WAWebBlockedDrawer`, `WAWebBusinessProfileCoverPhoto`, `WAWebBusinessProfileIconSection`, `WAWebChatInfoActionButton`, `WAWebChatInfoDescriptionSection`, `WAWebChatInfoDrawerBlock`, `WAWebChatInfoDrawerRow`, `WAWebChatInfoDrawerSection`, `WAWebChatInfoExpandButton`, `WAWebChatInfoPhoneNumberVisibilityIndicator`, `WAWebChatInfoStarredCount`, `WAWebCommonGroupInfoDescriptionSection`, `WAWebContactEditDrawer`, `WAWebContactEditDrawerLayoutV1`, `WAWebContactEditDrawerLayoutV2`, `WAWebContactInfoCard`, `WAWebContactInfoCardRenderMsg`, `WAWebCreateOrEditListDrawer`, `WAWebDefaultAddProfilePicture`, `WAWebDefaultEphemeralityDrawer`, `WAWebDefaultProfilePicture`, `WAWebDrawer`, `WAWebDrawerBlock`, `WAWebDrawerBody`, `WAWebDrawerButton`, `WAWebDrawerButtonRefreshed`, `WAWebDrawerHeader`, `WAWebDrawerItem`, `WAWebDrawerResolver`, `WAWebDrawerSection`, `WAWebDrawerSectionRefreshed`, `WAWebEventsInChatDrawer`, `WAWebExistingGroupPermissionsDrawer`, `WAWebExternalBetaDrawerButton`, `WAWebGlobalChatThemeDrawer`, `WAWebGroupInfoCreatedBySection`, `WAWebGroupInfoEventsSection`, `WAWebGroupInfoIntegritySection`, `WAWebGroupInfoPhoto`, `WAWebGroupInfoSeparator`, `WAWebGroupInfoSubjectInput`, `WAWebHatchLoadingDrawer`, `WAWebHelpDrawer`, `WAWebInitialsProfilePicture`, `WAWebLabelsInfoDrawerLabelWell`, `WAWebLanguageDrawer`, `WAWebLimitSharingDrawer`, `WAWebLoadingDrawer`, `WAWebLockedChatsDrawer`, `WAWebMidDrawerEmptyState`, `WAWebMsgDrawer`, `WAWebNewChatDrawer`, `WAWebNewGroupPermissionsDrawer`, `WAWebNewSubgroupSuggestionDrawer`, `WAWebProfileNavBarItem`, `WAWebProfilePicPicker`, `WAWebSMBDataSharingDrawer`, `WAWebScreenLockDrawer`, `WAWebSecurityDrawer`, `WAWebSecurityDrawerSection`, `WAWebUseBusinessProfile`, `WAWebWallpaperDrawer`, `WDSDialogProfilePhoto`, `WDSProfilePhoto`, `WDSProfilePhotoSegmentedRing`

### dialog.tsx (67)

`WAWebAddToFavoritesModal`, `WAWebAddToListModal`, `WAWebAfterReadDurationPopup`, `WAWebAppLockConfirmationDialog`, `WAWebBlockBusinessDialogV2`, `WAWebBlockBusinessPopup`, `WAWebBookingConfirmationHeader`, `WAWebBookingConfirmationHeaderVisual`, `WAWebChatLockArchivePopup`, `WAWebChatLockSetupCodeModal`, `WAWebCheckmarkInfoModal`, `WAWebClearChatPopup`, `WAWebConfirmLogoutDialogV2`, `WAWebConfirmLogoutModal`, `WAWebConfirmPopup`, `WAWebConfirmationModal`, `WAWebDOIntroPopup`, `WAWebDeleteChatDialogV2`, `WAWebDownloadLogsPopup`, `WAWebEmailConfirmationModal`, `WAWebEnforcementPolicyDetailsModal`, `WAWebEventsRSVPPopup`, `WAWebGuidePopup`, `WAWebIconPopup`, `WAWebInAppSignupConfirmationHeader`, `WAWebInAppSignupConfirmationHeaderVisual`, `WAWebKeepInChatWarningDialog`, `WAWebKeyboardShortcutsPopup`, `WAWebLimitSharingDisableConfirmationPopup`, `WAWebLimitSharingInvokeBlockedPopup`, `WAWebLoadingConfirmPopup`, `WAWebLoadingModal`, `WAWebModal`, `WAWebModalsListModal`, `WAWebMutePopup`, `WAWebOpenWhatsNewDialog`, `WAWebPDFNErrorModals`, `WAWebPDFNModal`, `WAWebPDFNWhatsAppModal`, `WAWebPaidPartnershipLabelModal`, `WAWebPhoneNumberConfirmationModal`, `WAWebPhotoViewerModal`, `WAWebPinChatAuraUpsellModal`, `WAWebReportPopupBase`, `WAWebReportSpamPopup`, `WAWebSMBListsIntroPopup`, `WAWebSafetyToolsModal`, `WAWebSagaModal`, `WAWebSagaV1Modal`, `WAWebSendFeedbackModal`, `WAWebSharePhoneNumberModal`, `WAWebSmsRegistrationConfirmation`, `WAWebSubgroupJoinModal`, `WAWebSupportChatConfirmationModal`, `WAWebThemePopup`, `WAWebTosGatedModal`, `WAWebUnexpectedFatalErrorModal`, `WAWebUserConfirmationModal`, `WAWebVcardModalDetails`, `WAWebVcardWidChoiceModal`, `WAWebViewRepliesThreadsModal`, `WAWebWaComSignupSmsRegistrationConfirmation`, `WAWebWhatsNewModal`, `WDSConfirmDialog`, `WDSConfirmDialogVerificationField`, `WDSDialog`, `WDSIntroDialog`

### context-menu.tsx / dropdown-menu.tsx (64)

`WAWebActionMenuItem`, `WAWebAdCreationDropdownItem`, `WAWebArchiveMenuItem`, `WAWebArchivedChatlistHeaderDropdownItem`, `WAWebAttachMenuPopup`, `WAWebBroadcastMenuDropdown`, `WAWebCellMenuItem`, `WAWebChannelsChatlistHeaderDropdownItems`, `WAWebChatCellContextMenuV2`, `WAWebChatContextMenuItemAddContact`, `WAWebChatContextMenuItemArchive`, `WAWebChatContextMenuItemBlock`, `WAWebChatContextMenuItemDelete`, `WAWebChatContextMenuItemEditLabel`, `WAWebChatContextMenuItemLock`, `WAWebChatContextMenuItemMarkUnread`, `WAWebChatContextMenuItemMute`, `WAWebChatContextMenuItemPin`, `WAWebChatContextMenuItemUnlock`, `WAWebChatContextMenuItemViewInfo`, `WAWebChatListFilterLabelsDropdownMenu`, `WAWebChatListFilterListsDropdown`, `WAWebChatListMenuItem`, `WAWebChatlistHeaderDropdown`, `WAWebClearSelectedChatsDropdownItem`, `WAWebComposeBoxPanelsMenu`, `WAWebComposeBoxPanelsMenuButton`, `WAWebContactMenuDropdown`, `WAWebDeleteMenuItem`, `WAWebDeleteSelectedChatsDropdownItem`, `WAWebDropdown`, `WAWebDropdownItem`, `WAWebDropdownItemSeparator`, `WAWebDropdownV2`, `WAWebExportChatMenuItem`, `WAWebGroupMenuDropdown`, `WAWebLabelsDropdown`, `WAWebListChatListFilterRightClickMenu`, `WAWebListsChatlistHeaderDropdownItem`, `WAWebLogoutChatlistHeaderDropdownItem`, `WAWebMarkAllChatsAsReadChatlistHeaderDropdownItem`, `WAWebMarkUnreadMenuItem`, `WAWebMenu`, `WAWebMenuBar`, `WAWebMenuItem`, `WAWebMessageMenu`, `WAWebMultiSelectAddToListMenuItem`, `WAWebMuteMenuItem`, `WAWebNewGroupChatlistHeaderDropdownItem`, `WAWebPanelsMenu`, `WAWebPanelsMenuTab`, `WAWebPanelsMenuTabMarker`, `WAWebPerformantMenu`, `WAWebPinMenuItem`, `WAWebQuickRepliesChatlistHeaderDropdownItem`, `WAWebScreenLockChatlistHeaderDropdownItem`, `WAWebSelectChatsChatlistHeaderDropdownItem`, `WAWebSelectMenuItem`, `WAWebStarredChatlistHeaderDropdownItem`, `WAWebStaticMenuItem`, `WAWebSwitchMenuItem`, `WAWebUimUieMenu`, `WDSMenu`, `WDSMenuItem`

### primitives (button/badge/checkbox/...) (61)

`WAWebAddFavoriteButton`, `WAWebAndroidTabletIllustration`, `WAWebAnimatedPillWidth`, `WAWebBadge`, `WAWebBaseShimmerComponents`, `WAWebBroadcastInsightsChip`, `WAWebButton`, `WAWebChatInstantPill`, `WAWebChevronButton`, `WAWebCommandPaletteInput`, `WAWebConnectedPillButtons`, `WAWebCountryPhoneNumberInput`, `WAWebDebouncedLoadingScreen`, `WAWebExpandableText`, `WAWebFlatListLoadingSpinnerItem`, `WAWebHdDownloadButton`, `WAWebIconButton`, `WAWebIconTabs`, `WAWebInactiveTabConflict`, `WAWebInactiveTabRedirectOnMount`, `WAWebJumpToButtons`, `WAWebLabelEditInput`, `WAWebListButton`, `WAWebLoadingScreen`, `WAWebLogoutLoadingScreen`, `WAWebManageListButton`, `WAWebMentionPill`, `WAWebNativeAppDownloadButton`, `WAWebNewBroadcastHeaderButton`, `WAWebOpenMeTab`, `WAWebOrgNetworkHomeMeTabCard`, `WAWebPhoneNumberInput`, `WAWebPill`, `WAWebProgressBar`, `WAWebProgressRing`, `WAWebRadio`, `WAWebResponsesListShimmer`, `WAWebRichResponseTableFragment`, `WAWebRichResponseTableFragmentText`, `WAWebSharableEventInviteRsvpPill`, `WAWebSharableEventNewBadgeTag`, `WAWebSignupLoadingSpinner`, `WAWebSmsRegistrationPhoneNumberInput`, `WAWebSpinner`, `WAWebSubgroupSwitcherButton`, `WAWebTabs`, `WAWebTeeLockBadge`, `WAWebText`, `WAWebUnstyledButton`, `WAWebWaComSignupSmsPhoneNumberInput`, `WDSBadge`, `WDSBaseCheckbox`, `WDSBaseRadio`, `WDSButton`, `WDSChip`, `WDSListItemSwitchAddOn`, `WDSSpinner`, `WDSSpinnerElement`, `WDSSwitch`, `WDSText`, `WDSTextField`

### message-media.tsx / message-attachments.tsx (61)

`WAWebAlbumMessageComponent`, `WAWebChatInfoMediaSection`, `WAWebChatLastMsgMediaThumb`, `WAWebChatQuotedMsgThumbnailIcon`, `WAWebContactImage`, `WAWebDetailImage`, `WAWebDocStateControls`, `WAWebFilePicker`, `WAWebGroupChatImage`, `WAWebHarmfulFileWarningModal`, `WAWebIcDocBaseIcon`, `WAWebImageCarousel`, `WAWebImageSlide`, `WAWebInstantQuotedMsgThumbnailIcon`, `WAWebMediaAlbumGrid`, `WAWebMediaAutoDownloadDrawer`, `WAWebMediaAutoDownloadQualityDrawer`, `WAWebMediaBubble`, `WAWebMediaDocument`, `WAWebMediaGenerationFailedContent`, `WAWebMediaHubFooterEntryPoint`, `WAWebMediaHubLoadingSkeletons`, `WAWebMediaHubNavBarItem`, `WAWebMediaLinkPreview`, `WAWebMediaLinkPreviewDescription`, `WAWebMediaLinkPreviewImage`, `WAWebMediaLinkPreviewImageLayout`, `WAWebMediaLinkPreviewTitle`, `WAWebMediaMissingModal`, `WAWebMediaMsgFailIcon`, `WAWebMediaMsgPreview`, `WAWebMediaMsgPreviewQuotedMsgThumbnailIcon`, `WAWebMediaMsgTooLargeFailIcon`, `WAWebMediaNeedPokeModal`, `WAWebMediaNotReadableModal`, `WAWebMediaStage`, `WAWebMediaStateControlDownload`, `WAWebMediaStateControls`, `WAWebMediaThumbnail`, `WAWebMediaTimeLeftEta`, `WAWebMediaUnsupportedModal`, `WAWebMediaUploadQualityDrawer`, `WAWebMediaVideo`, `WAWebMediaVideoLinkPreview`, `WAWebMessageAlbumRow`, `WAWebMessageLoadingMedia`, `WAWebMessageThumbShadeTop`, `WAWebMessageVcardDocument`, `WAWebMsOfficeDocIcon`, `WAWebPDFNHeaderImage`, `WAWebProfileImage`, `WAWebQuotedMsgQuotedMedia`, `WAWebRenderAlbumPreviewIcon`, `WAWebRenderDocumentPreviewIcon`, `WAWebSocialMediaTrustSignals`, `WAWebStackedCirclesImage`, `WAWebStatusThumbnail`, `WAWebVideo`, `WAWebVideoAvatarContent`, `WAWebVideoPlaybackSpeedButton`, `WAWebVideoPreview`

### chat-list.tsx (38)

`WAWebCellFrame`, `WAWebCellFrameV2`, `WAWebCellV2`, `WAWebChannelsFilterEmptyState`, `WAWebChatArchivedEntryPoint`, `WAWebChatCellV2`, `WAWebChatLastMsg`, `WAWebChatListEncryptionInfoDialog`, `WAWebChatListFilters`, `WAWebChatListFiltersDynamic`, `WAWebChatListFiltersNewListButton`, `WAWebChatListLeadStageFilter`, `WAWebChatListTimestamp`, `WAWebChatTimestamp`, `WAWebChatUnreadCount`, `WAWebChatlistBanners`, `WAWebChatlistFunctional`, `WAWebChatlistHeaderV2`, `WAWebChatlistItem`, `WAWebChatlistPanelDrawerButton`, `WAWebChatlistPanelFunctional`, `WAWebChatlistPanelFunctionalLegacy`, `WAWebChatlistPanelNuxBanners`, `WAWebChatlistResizeHandle`, `WAWebChatlistTertiaryPillsRow`, `WAWebChatlistWrappedItem`, `WAWebChatsNavBarItem`, `WAWebDesktopUpsellChatlistToastbar`, `WAWebEventsDrawerEventCell`, `WAWebFavoriteCell`, `WAWebListFilterButton`, `WAWebMultiSelectChatList`, `WAWebNuxQuickPromotionChatListBanner`, `WAWebOutContactCell`, `WAWebSelectModalSelectedChatList`, `WAWebUpcomingEventCell`, `WAWebWindowsArchivedChatsNavBarItem`, `WAWebWindowsLockedChatsNavBarItem`

### composer.tsx (rich text) (34)

`WAWebBlockQuoteMutatorComponent`, `WAWebBoldMutatorComponent`, `WAWebBulletedListItemMutatorComponent`, `WAWebBulletedListMutatorComponent`, `WAWebChatTextMentionMutatorComponent`, `WAWebCodeMutatorComponent`, `WAWebEmojiMutatorComponent`, `WAWebHighlightMutatorComponent`, `WAWebInlineCodeMutatorComponent`, `WAWebItalicMutatorComponent`, `WAWebLexicalTypeAheadList`, `WAWebLexicalTypeAheadRow`, `WAWebLexicalWAWebMenu`, `WAWebLinkMutatorComponent`, `WAWebLongLinkMutatorComponent`, `WAWebMentionAllMutatorComponent`, `WAWebMentionMutatorComponent`, `WAWebMentionMutatorComponentBase`, `WAWebNumberedListItemMutatorComponent`, `WAWebNumberedListMutatorComponent`, `WAWebPhoneNumberMutatorComponent`, `WAWebRichTextField`, `WAWebRichTextFieldEmojiTextBlock`, `WAWebRichTextHeading`, `WAWebRichTextInput`, `WAWebRichTextInputContentEditable`, `WAWebShortNameTextMentionMutatorComponent`, `WAWebSpoilerMutatorComponent`, `WAWebStrikethroughMutatorComponent`, `WAWebSuspiciousLinkMutatorComponent`, `WAWebTextMentionMutatorComponent`, `WAWebWDSRichTextField`, `WDSRichTextField`, `WDSRichTextShell`

### sticker-picker.tsx (24)

`WAWebAttachMenuPopupItemStickers`, `WAWebControlledAnimatedSticker`, `WAWebMediaStickerPack`, `WAWebMessageGroupedSticker`, `WAWebMessageGroupedStickerCheckbox`, `WAWebMessageStickerBubble`, `WAWebMessageStickerMediaControl`, `WAWebShowExternalStickerFavoriteErrorToast`, `WAWebSticker`, `WAWebStickerCreateButton`, `WAWebStickerDetailsStickerPackInfo`, `WAWebStickerPackDrawerButton`, `WAWebStickerPackInfoDetailsDrawerModal`, `WAWebStickerPanel`, `WAWebStickerPanelContent`, `WAWebStickerPanelContentDiscoveryDeferred`, `WAWebStickerPanelContentEmpty`, `WAWebStickerPanelContentStickerItem`, `WAWebStickerPanelContentStickerPackStickersFavorite`, `WAWebStickerPanelContentStickerPackStickersRecentMd`, `WAWebStickerPanelContentStickerSearchResultsScrollGrid`, `WAWebStickerPanelContentStickersScrollGridPresentational`, `WAWebStickerSuggestionResults`, `WAWebStickersDetailsDrawerModal`

### status.tsx (20)

`WAWebBroadcastStatusLabel`, `WAWebChatHeaderTextStatusBubble`, `WAWebHeaderStatus`, `WAWebOrgMemberTextStatus`, `WAWebStatusCell`, `WAWebStatusChatlistRing`, `WAWebStatusDrawer`, `WAWebStatusHoverPrefetch`, `WAWebStatusLastPostPreview`, `WAWebStatusList`, `WAWebStatusListHeader`, `WAWebStatusLoadingRingOverlay`, `WAWebStatusMainPane`, `WAWebStatusMainPaneEntry`, `WAWebStatusMentionRenderMsg`, `WAWebStatusNavBarItem`, `WAWebStatusProfilePhotoRing`, `WAWebStatusRingProfilePhoto`, `WAWebStatusSelectContactsModal`, `WAWebStatusTabHeader`

### message-attachments.tsx (link preview) (19)

`WAWebActionLinkButterbar`, `WAWebContactInfoLinkedAccountRow`, `WAWebContactInfoLinkedSocialAccounts`, `WAWebCopyLinkButton`, `WAWebCopyLinkToast`, `WAWebExternalLink`, `WAWebExternalLinkPopup`, `WAWebForwardedInfoHeaderLink`, `WAWebGroupLinkResetConfirmationModal`, `WAWebLongLinkPop`, `WAWebMessageCommunityLinkGroup`, `WAWebMessageCommunityLinkGroupTitle`, `WAWebMessageEditLinkPreviewPanel`, `WAWebRemoveLinkJoinedMembersModal`, `WAWebSendLinkButton`, `WAWebSharableEventLinkDialogs`, `WAWebSuspiciousLinkPopup`, `WAWebUnifiedResponseLinkifiedText`, `WDSTextualLink`

### media-viewer.tsx (19)

`WAWebGalleryMsg`, `WAWebLoadingMediaViewer`, `WAWebMediaGallery`, `WAWebMediaGalleryHeader`, `WAWebMediaGalleryView`, `WAWebMediaHubEmptyGalleryEntryPoint`, `WAWebPipButton`, `WAWebPipCloseButton`, `WAWebPipFloatingMsgVideoPlayer`, `WAWebPipFloatingVideoPlayer`, `WAWebPipFullscreenToggleButton`, `WAWebPipMsgVideoPlayer`, `WAWebPipOverlay`, `WAWebPipShade`, `WAWebPipSharedVideoPlayer`, `WAWebPipVideoControls`, `WAWebPipVideoRefControls`, `WAWebPipYoutubeVideoPlayer`, `WAWebPipYoutubeVideoTag`

### voice-message.tsx / audio-recorder.tsx (19)

`WAWebPttAudioBody`, `WAWebPttAudioBubble`, `WAWebPttAudioMediaState`, `WAWebPttAudioMessageComponent`, `WAWebPttAudioPlayer`, `WAWebPttAudioStatus`, `WAWebPttAudioStatusBadge`, `WAWebPttCancelButton`, `WAWebPttCloseButton`, `WAWebPttComposer`, `WAWebPttComposerRangeInput`, `WAWebPttComposerWaveform`, `WAWebPttMessageComponent`, `WAWebPttMessageWaveform`, `WAWebPttMicrophoneRecovery`, `WAWebPttPauseResumeRecordingButton`, `WAWebPttPlayPauseButton`, `WAWebPttSendButton`, `WAWebPttStartRecordingButton`

### chat-search.tsx / search-input.tsx (17)

`WAWebChannelsFilterSearchFooter`, `WAWebChatListSearch`, `WAWebDesktopUpsellSearchToastbar`, `WAWebMenuSearch`, `WAWebMessageForwardedIndicatorSearchTheWeb`, `WAWebMultiSearchModal`, `WAWebOrgMemberSearchErrorRow`, `WAWebOrgMemberSearchLoadingRow`, `WAWebSearchFilterChip`, `WAWebSearchPluginBingIconIcon`, `WAWebSearchPluginGoogleIconIcon`, `WAWebSearchTheWebModal`, `WAWebSearchZeroState`, `WAWebSearchZeroStateRecentSearchItem`, `WAWebSelectModalSearchBox`, `WAWebWebSearchPopup`, `WDSSearchBar`

### composer.tsx (16)

`WAWebAcp2ComposerNotice`, `WAWebAnnouncementsOnlyMsgBar`, `WAWebComposeBox`, `WAWebComposeBoxPopupPanel`, `WAWebComposeBoxPopupPanels`, `WAWebComposeBoxSendButton`, `WAWebDeleteUnblockMsgBar`, `WAWebHatchCvmPinComposerNotice`, `WAWebHatchCvmPinMsgBar`, `WAWebHatchCvmTransferringMsgBar`, `WAWebMessageComposer`, `WAWebMessageEditComposer`, `WAWebNonMemberGroupMsgBar`, `WAWebSuspendedGroupMsgBar`, `WAWebSuspendedOrTerminatedGroupMsgBarV2`, `WAWebTerminatedGroupMsgBar`

### attach-menu.tsx (14)

`WAWebAttachMediaViewOnce`, `WAWebAttachMediaViewOnceInChat`, `WAWebAttachMediaViewOnceNux`, `WAWebAttachMenuBarItem`, `WAWebAttachMenuPopupItemAudio`, `WAWebAttachMenuPopupItemCamera`, `WAWebAttachMenuPopupItemContacts`, `WAWebAttachMenuPopupItemDocuments`, `WAWebAttachMenuPopupItemPhotos`, `WAWebAttachMenuPopupItemPolls`, `WAWebAttachMenuPopupItemQuestion`, `WAWebAttachMenuPopupItemQuickReplies`, `WAWebAttachMenuPopupItemQuiz`, `WAWebQuarantinedAttachmentInterstitial`

### emoji-picker.tsx / emoji.tsx (14)

`WAWebEmoji`, `WAWebEmojiGridPicker`, `WAWebEmojiPanel`, `WAWebEmojiPanelContent`, `WAWebEmojiPanelContentEmojiRow`, `WAWebEmojiPanelContentSectionScrollList`, `WAWebEmojiPanelMenuSectionIcon`, `WAWebEmojiPanelMenuSectionTab`, `WAWebEmojiPickerOption`, `WAWebEmojiRowPicker`, `WAWebEmojiSkinTonePicker`, `WAWebEmojiText`, `WAWebMessageAnimatedEmoji`, `WAWebReactionEmoji`

### chat-header.tsx / typing-indicator.tsx (13)

`WAWebBroadcastSubtitle`, `WAWebChatSubtitleText`, `WAWebChatstateInfo`, `WAWebCommonGroupSubtitle`, `WAWebGroupSubtitle`, `WAWebLabelChatHeaderButton`, `WAWebMessageBubbleTypingIndicator`, `WAWebMessageKeptBySubtitle`, `WAWebReportedMsgSubtitle`, `WAWebSmsRegistrationSubtitle`, `WAWebTypingIndicator`, `WAWebTypingIndicatorRecording`, `WAWebUserSubtitle`

### reaction-picker.tsx (7)

`WAWebAddReactionPill`, `WAWebReactionCellDetailThumb`, `WAWebReactionDetailsPaneTitle`, `WAWebReactionsBubble`, `WAWebReactionsPanel`, `WAWebSendReactionsTray`, `WAWebSendReactionsTrayV2`

### gif-picker.tsx (7)

`WAWebGifPanel`, `WAWebGifPanelGifPreview`, `WAWebGifPanelGifSearch`, `WAWebGifPanelMenuSectionIcon`, `WAWebGifPanelMenuSectionTab`, `WAWebMessageGif`, `WAWebMessageGifState`

### shortcuts-dialog.tsx (5)

`WAWebCommandPalette`, `WAWebKeyboardHotKeys`, `WAWebKeyboardListHotKeys`, `WAWebKeyboardShortcut`, `WAWebKeyboardTopLevelHotKeys`

### nav-rail.tsx (4)

`WAWebBetaNavBarItem`, `WAWebFeedbackNavBarItem`, `WAWebMeTabNavBarItem`, `WAWebSharableEventNavBarItem`

### reply-preview.tsx (4)

`WAWebQuotedMsg`, `WAWebQuotedMsgAdminGroupName`, `WAWebQuotedMsgContent`, `WAWebStatusLoadingQuoted`

### avatar.tsx (3)

`WAWebAvatarSpinner`, `WAWebOrgNetworkHomeAvatar`, `WAWebPhotoCaptureCameraRecovery`

### expression-panel.tsx (2)

`WAWebComposeBoxExpressionPanels`, `WAWebExpressionsPanelPicker`

### poll-composer.tsx (2)

`WAWebPollOptionImage`, `WAWebQuestionReplyQuotedMessage`

### message-info.tsx / message-status.tsx (1)

`WAWebChatMsgAck`

### media-composer.tsx (1)

`WAWebMessageCaption`

## No own UI

`BaseBadge`, `BaseButton`, `BaseButtonV3`, `BaseCellLayout`, `BaseCheckbox`, `BaseContextualLayer`, `BaseFocusRing`, `BaseHeading`, `BaseImage`, `BaseInlinePressable`, `BaseInput`, `BaseLink`, `BaseLinkV2`, `BaseMenu`, `BaseNestedPressableHack_DO_NOT_USE`, `BasePopover`, `BasePopoverDownEdgeArrow.svg`, `BasePopoverDownInsetArrow.svg`, `BasePopoverRightEdgeArrow.svg`, `BasePopoverRightInsetArrow.svg`, `BaseProfilePhoto`, `BaseRadio`, `BaseScrollableArea`, `BaseSvgImage`, `BaseSwitch`, `BaseTextInputV2`, `BaseTextV2`, `BaseTheme`, `BaseToast`, `BaseTooltipGroup`, `BaseView`, `BaseViewHideable`, `CheckmarkCircleFillIOS.svg`, `CometComponentWithKeyCommands`, `CometExceptionDialog`, `CometNoopExceptionDialog`, `CometPressable`, `CometPressableOverlay`, `CometThemeInfraBaseTheme`, `CometVirtualization`, `ExclamationmarkCircleFillIOS.svg`, `FDSTextContext_Old`, `FocusGroup`, `FocusRegion`, `FocusWithinHandler`, `MLCComposer`, `MLCHealthInstrumentationPlugin__INTERNAL`, `MLCInstrumentationPluginDeferred__INTERNAL`, `MLCInstrumentationPlugin__INTERNAL`, `MLCInteractionInstrumentationPlugin__INTERNAL`, `MLCTypingPerformancePlugin__INTERNAL`, `MagnifyingglassIOS.svg`, `Pressable`, `PressableText`, `ReactContextMenuEvent`, `ReactFocusEvent`, `ReactHoverEvent`, `ReactKeyboardEvent`, `ReactPressEvent`, `ReactUseEvent`, `RecoverableViolationWithComponentStack`, `ScreenReaderText`, `ServerHTML`, `VultureJSDeadComponent`, `WAWebAccessibility`, `WAWebAnimationGroupItem`, `WAWebApp`, `WAWebAppInitializer`, `WAWebAttachMenuPopupItemEvents`, `WAWebBox`, `WAWebCellRequest`, `WAWebChatAction`, `WAWebChatParticipantUtils`, `WAWebChatThemeCanvas`, `WAWebClickable`, `WAWebClickableLink`, `WAWebComposerPathfinderPlugin`, `WAWebConflict`, `WAWebContentPlaceholder`, `WAWebCopyPasteSelectable`, `WAWebEditorInitialSelectionPlugin`, `WAWebEditorInitialStatePlugin`, `WAWebEditorStatePlugin`, `WAWebEmojiPanelSearchResultsAnnouncement`, `WAWebEmojisPlugin`, `WAWebFloatingToolbarPlugin`, `WAWebGroupInviteUtils`, `WAWebHatchCommandPickerPlugin`, `WAWebImgWithFallback`, `WAWebInstantCardPlaceholder`, `WAWebKeyboardRotateFocus`, `WAWebKeyboardRotateFocusArrows`, `WAWebKeyboardRotateFocusModal`, `WAWebLottieSticker`, `WAWebManageCollectionIntegrityBanner`, `WAWebMediaDocumentBubbleActions`, `WAWebMediaGalleryMediaCanvas`, `WAWebMembershipApprovalRequestsBanner`, `WAWebMentionsPlugin`, `WAWebMenuController`, `WAWebMessageBubbleActions`, `WAWebMessageNotificationHelpers`, `WAWebMessagePlaceholder`, `WAWebMessageSpacerText`, `WAWebNuxCollectionsBanner`, `WAWebOrgNameWithIcon`, `WAWebPasswordInputWithEmojiSupport`, `WAWebPttAudioFilePlaceholder`, `WAWebRequestPhoneNumberMessage`, `WAWebRequestReviewReasonScreenDrawer`, `WAWebResizeObserver`, `WAWebRgbaCanvas`, `WAWebRichTextInputPlugins`, `WAWebSelectableAvatar`, `WAWebSharableEventInviteActions`, `WAWebSpacerText`, `WAWebSpoilerParticlesCanvas`, `WAWebStickerAnimationCanvas`, `WAWebStickerControlledAnimationCanvas`, `WAWebStickerLikeMsgPlaceholder`, `WAWebStickerOverlayAnimation`, `WAWebStickerReactionPlaceholder`, `WAWebSubgroupSendRequestModal`, `WAWebSystemMessageWithSingleCTA`, `WAWebTextBubbleSpacer`, `WAWebTextFormatPreviewPlugin`, `WAWebTextFormatShortcutsPlugin`, `WAWebTextUtils`, `WAWebTransitionPrimitive`, `WDSMenuBarItemWithWDSMenu`, `XPlatReactFocusRegion`, `XmarkCircleFillIOS.svg`, `useDynamicVirtualizationMargin`, `useTimeoutStateSinceFirstMounting`, `useWAWebCagEventsAwarenessBanner`, `useWAWebCappingSubscriptionToast`, `useWAWebCappingWarningBanner`, `useWAWebConversationPanelFiller`, `useWAWebConversationPanelSelectionMenu`, `useWAWebGroupMembershipFormJoin`, `useWAWebIsReadyToShowStickers`, `useWAWebSharableEventNewChatPinnedItems`, `useWAWebTeeChatNotAvailableOnWebBanner`, `useWeightedScrollSpeedRef`

## Out of scope

`BaseAspectRatioContainer`, `BaseButtonInternal`, `BaseContextualLayerAnchorRoot`, `BaseContextualLayerDefaultContainer`, `BaseDOMContainer`, `BaseLinkInternal`, `BasePopoverSVGArrowContainer`, `BasePortal`, `BaseTextV2SpanWrapper`, `BaseTextV2TooltipWrapper`, `BaseThemeProvider`, `BaseToastContentWrapper`, `BaseTooltipTargetWrapper`, `CometErrorBoundary`, `CometKeyCommandWrapper`, `CometPressableOverlayContainer`, `CometThemeInfraBaseThemeContext`, `ErrorBoundary`, `GlobalVideoPortsProvider`, `HiddenSubtreeContextProvider`, `MLCMetadataContext`, `WAWebAGMCtwaMessage`, `WAWebActiveAccountInfoContext`, `WAWebAdaptiveLayoutContext`, `WAWebAdaptiveLayoutRoot`, `WAWebAddGroupParticipantGroupHistoryContext`, `WAWebAddGroupParticipantGroupHistoryContextProvider`, `WAWebAddOnBubblesContainer`, `WAWebAddToCartIcon`, `WAWebAdsCreationChatlistHeaderDropdownItem`, `WAWebAiHubNavBarItem`, `WAWebAiModeSelector`, `WAWebAlternateDeviceLinkingLink`, `WAWebAppContext`, `WAWebAppRootInteractionContext`, `WAWebAttachMenuPopupItemCatalog`, `WAWebAttachMenuPopupItemOrders`, `WAWebAttachMenuPopupPix`, `WAWebAttachMenuPopupUprPaymentRequest`, `WAWebAttachmentLoaderButton`, `WAWebBizAGMCatalogCta`, `WAWebBizAGMFlowCta`, `WAWebBizAGMSignupHeader`, `WAWebBizAGMWebsiteCta`, `WAWebBizAIAppointmentsQEExposureRoot`, `WAWebBizAIQEExposureHost`, `WAWebBizAdCreationEntryPointModal`, `WAWebBizAdCreationLoadingFallback`, `WAWebBizAdCreationNavBarItem`, `WAWebBizAdCreationReturnBoundary`, `WAWebBizAdManagementLoadingFallback`, `WAWebBizAdsErrorPopup`, `WAWebBizAgentSmbOffboardingMsgBar`, `WAWebBizAgentTerminationModal`, `WAWebBizAgentTerminationMsgBar`, `WAWebBizAiBlockMsgBar`, `WAWebBizAiEditLearnBanner`, `WAWebBizAiMessageEditPostEditHintProvider`, `WAWebBizAiMessageEditPostEditHintSlot`, `WAWebBizAiMetaOneDialogHost`, `WAWebBizAiMetaOneUnavailableRequest`, `WAWebBizAiMuteUnmuteErrorDrawer`, `WAWebBizAiRepliesControlPopup`, `WAWebBizAiSmartComposerAccentFrame`, `WAWebBizAiSmartComposerStatusPlaceholder`, `WAWebBizBot1pLearnMore`, `WAWebBizBotLearnMoreContentData`, `WAWebBizBotTos`, `WAWebBizBotTosContent`, `WAWebBizBrandingLine`, `WAWebBizBroadcastCreationGate`, `WAWebBizBroadcastNavBarItem`, `WAWebBizBroadcastNewBroadcastFlowRouter`, `WAWebBizBroadcastProAudienceStatusProvider`, `WAWebBizBroadcastProDownloadProgressHost`, `WAWebBizBroadcastProReminderHost`, `WAWebBizBroadcastsChatlistHeaderDropdownItem`, `WAWebBizCatalogPreviewContainer`, `WAWebBizChatAssignmentAiRepliesModal`, `WAWebBizChatAssignmentForMultipleChatsAiRepliesModal`, `WAWebBizChatAssignmentModal`, `WAWebBizCoverPhotoPicker`, `WAWebBizCtwaContext`, `WAWebBizCtwaContextImagePreview`, `WAWebBizCtwaContextLargeImagePreview`, `WAWebBizCtwaContextPreviewIcon`, `WAWebBizCtwaContextSourceButton`, `WAWebBizCtwaContextThumbImage`, `WAWebBizCtwaContextVideoPreview`, `WAWebBizCtwaPreview`, `WAWebBizCtwaThumbnailImage`, `WAWebBizMerchantDetailsEntityTypePopup`, `WAWebBizMultiSelectProductList`, `WAWebBizNativeAdsDrawer`, `WAWebBizNativeAdsLoadingDrawer`, `WAWebBizNativeAdsTaskSession`, `WAWebBizNativeAdsTwoPhaseContainer`, `WAWebBizOpenBookingConfirmationDrawer`, `WAWebBizOpenOrderStatusDrawer`, `WAWebBizOrderExpansionModal`, `WAWebBizOrderPreview`, `WAWebBizProductInfo`, `WAWebBizSendCatalogLinkFlow`, `WAWebBizSendProductButton`, `WAWebBizSendProductLinkFlow`, `WAWebBizSignupConfirmationPopup`, `WAWebBizSuspiciousLabel`, `WAWebBizTemplateButtons`, `WAWebBizTemplateMessageFooter`, `WAWebBizToolsChatlistHeaderDropdownItem`, `WAWebBizToolsNavBarItem`, `WAWebBizTwoColumnLayout`, `WAWebBizVPVDebugOverlay`, `WAWebBizVPVTrackableMessageComponent`, `WAWebBotCommandMutatorComponent`, `WAWebBotCommandSuggestionResult`, `WAWebBotCommandSuggestions`, `WAWebBotConnectorActionCard`, `WAWebBotFeatureNotAvailable`, `WAWebBotFeedbackModal`, `WAWebBotFileCard`, `WAWebBotFileCardLayout`, `WAWebBotInlineImage`, `WAWebBotInvokeUpsellRow`, `WAWebBotLearnMore`, `WAWebBotMarkdownImage`, `WAWebBotNux`, `WAWebBotPluginCarouselChevronBtn`, `WAWebBotPluginCarouselWrapper`, `WAWebBotPluginMsgBubbleMeta`, `WAWebBotPostCard`, `WAWebBotReelsPluginLinkPreview`, `WAWebBotSecureCredentialRequestCard`, `WAWebBotShoppingItemCard`, `WAWebBotSourceReportDialog`, `WAWebBotSourceReportMenu`, `WAWebBotSpaceCard`, `WAWebBotSuggestions`, `WAWebBotSupportMsgBar`, `WAWebBotTaskCard`, `WAWebBubbleAnimationWrapper`, `WAWebCartIcon`, `WAWebCartQuantityControls`, `WAWebCatalogChatlistHeaderDropdownItem`, `WAWebCatalogLoadError`, `WAWebCatalogNuxBanners`, `WAWebCatalogProductRemovedNotice`, `WAWebChatCellDebugMenuItems`, `WAWebChatCheckboxWrapper`, `WAWebChatThemeProvider`, `WAWebChatUnblockableContactWrapper`, `WAWebChatlistPageNavigation`, `WAWebChatlistPanelWrapper`, `WAWebCoexEditDeleteAlertModal`, `WAWebCoexSystemMessageModalContent`, `WAWebCometRouterMetaManager`, `WAWebCommentsBubbleContainer`, `WAWebCommerceButton`, `WAWebCommonCartIconMenuBarItem`, `WAWebConsumerAddPixKeyFlow`, `WAWebConsumerMultiSelectBar`, `WAWebConsumerMultiSelectBarOverflowMenu`, `WAWebConsumerPaymentsHomeDrawer`, `WAWebConsumerPromotionsDrawer`, `WAWebConsumerPromotionsSection`, `WAWebConsumerSeeAllTransactionsDrawer`, `WAWebConsumerSharePixContactPicker`, `WAWebConsumerSharePixSentDialog`, `WAWebConsumerTransactionRow`, `WAWebConsumerTransparencyModalDialog`, `WAWebContactFormWrapper`, `WAWebContextMenuManager`, `WAWebConversationDeprecatedLidChatBanner`, `WAWebConversationPanelWrapper`, `WAWebConversationWrapper`, `WAWebCustomerManagerLoadingDrawer`, `WAWebCustomerManagerNavBarItem`, `WAWebCustomerManagerRoot`, `WAWebDashDebugBubbleBadgeSlot`, `WAWebDeleteNewsletterMsgModal`, `WAWebDeleteRevokeMsgFlow`, `WAWebDesktopSharerContext`, `WAWebDevOnlyBadge`, `WAWebDragIconWrapper`, `WAWebDrawerManager`, `WAWebErrorBoundary`, `WAWebErrorBoundaryInstrumented`, `WAWebErrorBoundaryPopup`, `WAWebFlatListContainer`, `WAWebFloatingMsgVideoPlayerRenderer`, `WAWebForwardedAiBotMessageInfoHeader`, `WAWebForwardedBotFallbackBubble`, `WAWebForwardedNewsletterMessageInfoActionButton`, `WAWebForwardedNewsletterMessageInfoHeader`, `WAWebGalaxyFlowResponseLastMsg`, `WAWebGalaxyFlowsNavBarUtils`, `WAWebGdprRequestOverrideModal`, `WAWebGifProviderLogo`, `WAWebGroupAgentConflictPopup`, `WAWebGroupAgentOwnerLabel`, `WAWebGroupAgentSecurityDialog`, `WAWebGroupHistoryBundleInfoContextProvider`, `WAWebGroupIncompatibleDeviceAddPopup`, `WAWebGroupInviteLinkFlow`, `WAWebGroupMembershipFormInviteBubbleActionLazy`, `WAWebGroupMetaAiIncompatibleVersionPopup`, `WAWebHDMediaIconWrapper`, `WAWebHistorySyncComponents`, `WAWebHistorySyncInProgressPopup`, `WAWebHistorySyncNoticeLoading`, `WAWebHistorySyncPausedPopup`, `WAWebImagineQuotedThumbnail`, `WAWebImagineURImage`, `WAWebImagineVideoGenerating`, `WAWebInteractiveGalaxyFlowResponseMessage`, `WAWebInteractiveOrderQuotedMessage`, `WAWebInteractiveOrderStatusHeader`, `WAWebIntroPanelV2`, `WAWebLandingFooter`, `WAWebLandingHeader`, `WAWebLazyLoadFailureSignal`, `WAWebLazyLoadLoading`, `WAWebLimitSharingBlockedDueToAIAgent`, `WAWebLinkDeviceAndroidTablet`, `WAWebLinkDeviceApiCmdTooltip`, `WAWebLinkDeviceAppleTouchScreen`, `WAWebLinkDeviceAutoLogoutIFrame`, `WAWebLinkDeviceAutoLogoutToggle`, `WAWebLinkDeviceCodeView`, `WAWebLinkDeviceCommonComponents`, `WAWebLinkDeviceCommonInstructions`, `WAWebLinkDeviceInstructions`, `WAWebLinkDeviceInstructionsList`, `WAWebLinkDeviceMethod`, `WAWebLinkDevicePhoneNumber`, `WAWebLinkDevicePhoneNumberCodeCells`, `WAWebLinkDevicePhoneNumberCodeScreen`, `WAWebLinkDevicePhoneNumberEntryInput`, `WAWebLinkDevicePhoneNumberEntryScreen`, `WAWebLinkDeviceQrcode`, `WAWebLinkDeviceQrcodeLayout`, `WAWebLinkDeviceScreen`, `WAWebLinkDeviceScreenPrimaryButton`, `WAWebLinkDeviceWebRegistration`, `WAWebLoadingNewsletterPreviewModal`, `WAWebLoginPromptFooter`, `WAWebLogoInstagramColorIcon`, `WAWebLottieWrapper`, `WAWebMBSInboxOrderNotice`, `WAWebManageAdsDropdownItem`, `WAWebManageAiHandoffButton`, `WAWebMeTabFlow`, `WAWebMediaLinkPreviewContainer`, `WAWebMemberLabelRenderer`, `WAWebMessageAlbumWrapper`, `WAWebMessageAlbumWrapperGroupedSticker`, `WAWebMessageAlbumWrapperMenuContent`, `WAWebMessageComponentContext`, `WAWebMessageComponentWrapper`, `WAWebMessageContainer`, `WAWebMessageDebugPlaceholder`, `WAWebMessageDeeperContainer`, `WAWebMessageEditFlow`, `WAWebMessageHoverBarContainer`, `WAWebMessageHoverBarProvider`, `WAWebMessageNewsletterNotification`, `WAWebMessageStickerLikeBubbleContainer`, `WAWebMessageThumbShadeBottom`, `WAWebMessageWrapper`, `WAWebMetaAICTABanner`, `WAWebMetaAIIcon`, `WAWebMetaAiSubtitle`, `WAWebMetaAiThreadCreatedRenderMsg`, `WAWebMetaAiThreadCreationMenuItem`, `WAWebMetaAiThreadEmojiAvatar`, `WAWebMetaAiThreadHeaderPhotoBadge`, `WAWebMetaBotNavBarItem`, `WAWebMetaOneEntryPoint`, `WAWebModalManagerImplWrapper`, `WAWebMusicBubbleContent`, `WAWebMusicBubbleMessage`, `WAWebMusicLoadingRing`, `WAWebMusicLyricsPanel`, `WAWebMusicMarqueeTitle`, `WAWebMusicMessage`, `WAWebMusicMessageArtwork`, `WAWebMusicNewsletterAttribution`, `WAWebMusicSongUnavailableAlert`, `WAWebMusicUnavailableInCountryMessage`, `WAWebMusicVinylCard`, `WAWebNativeAdsExperimentInfoContext`, `WAWebNavigationBar`, `WAWebNewChatFlow`, `WAWebNewSubgroupSuggestionFlow`, `WAWebNewsletterAILabelBanner`, `WAWebNewsletterAcceptAdminInviteModal`, `WAWebNewsletterActionButtonWrapper`, `WAWebNewsletterAdminInviteMessageComponent`, `WAWebNewsletterAdminProfileAvatar`, `WAWebNewsletterAdminProfilePicture`, `WAWebNewsletterAdminProfilePicturePlaceholder`, `WAWebNewsletterAdminProfilesBanner`, `WAWebNewsletterChannelAlertsBanner`, `WAWebNewsletterChatHeaderSubtitle`, `WAWebNewsletterChatMenuDropdown`, `WAWebNewsletterChatsMigrationChatListBanner`, `WAWebNewsletterContactsReactionList`, `WAWebNewsletterConversationPanelHeader`, `WAWebNewsletterCreatedMessagePreview`, `WAWebNewsletterDSAModals`, `WAWebNewsletterDSAReportsDrawer`, `WAWebNewsletterDSAReportsFlow`, `WAWebNewsletterDSAReportsRow`, `WAWebNewsletterDeleteDrawer`, `WAWebNewsletterDeleteModal`, `WAWebNewsletterDrawerBodyParagraph`, `WAWebNewsletterErrorPopups`, `WAWebNewsletterFollowerInviteMessageComponent`, `WAWebNewsletterImageWithAction`, `WAWebNewsletterInfoPhoto`, `WAWebNewsletterLearnMoreModal`, `WAWebNewsletterMessageAdminContextCard`, `WAWebNewsletterModalsUtils`, `WAWebNewsletterName`, `WAWebNewsletterNotAvailableModal`, `WAWebNewsletterPinnedMessagesBanner`, `WAWebNewsletterReactionDetailsPane`, `WAWebNewsletterReactionsBubbleContainer`, `WAWebNewsletterRevokeInvitePopup`, `WAWebNewsletterSubscribeButton`, `WAWebNewsletterSubscriberList`, `WAWebNewsletterSuspendedConversationPanelBody`, `WAWebNewsletterSuspendedMessageBar`, `WAWebNewsletterSuspendedMessagePreview`, `WAWebNewsletterWamoSubMessageTypeContextMenu`, `WAWebNewsletterWamoSubMessageTypeContextMenuItem`, `WAWebNewsletterWamoSubMessageTypePopup`, `WAWebNewslettersNavBarItem`, `WAWebNuxCtwaSuggestionBanner`, `WAWebNuxOrderExpansion`, `WAWebOpenBotGroupOpenAddedModal`, `WAWebOpenChatFlow`, `WAWebOpenChatWithStartChatContext`, `WAWebOpenCoexSystemMessageModal`, `WAWebOpenGroupAgentProfile`, `WAWebOrderExpansionNotSupportedPopup`, `WAWebOrdersChatlistHeaderDropdownItem`, `WAWebPanelsMenuContainer`, `WAWebPaymentAmount`, `WAWebPaymentAmountDisplay`, `WAWebPaymentBackground`, `WAWebPaymentBoletoLogoIcon`, `WAWebPaymentDetailsPixCodeBubbleHeader`, `WAWebPaymentIcon`, `WAWebPaymentInfo`, `WAWebPaymentLinkComponents`, `WAWebPaymentLinkOrderDetailsHeader`, `WAWebPaymentLinkPreview`, `WAWebPaymentLinkTrustSignalFooter`, `WAWebPaymentMessage`, `WAWebPaymentMessageInvite`, `WAWebPaymentMessagePlaceholder`, `WAWebPaymentNoteMessage`, `WAWebPaymentPayWithRow`, `WAWebPaymentReminderHeader`, `WAWebPaymentReminderHeaderVisual`, `WAWebPaymentRequestBubbleNote`, `WAWebPaymentRequestHeader`, `WAWebPaymentRequestIcon`, `WAWebPaymentSendIcon`, `WAWebPaymentStatus`, `WAWebPaymentType`, `WAWebPaymentVisaLogoIcon`, `WAWebPhoneNumberWrapperMutatorComponent`, `WAWebPhotoCaptureCameraPermissionDialogLoader`, `WAWebPipCtwaSourceButton`, `WAWebPipManager`, `WAWebPixLogoIcon`, `WAWebPixSendFlow`, `WAWebPopoverContext`, `WAWebPortalThemeWrapper`, `WAWebProductCatalogCatalogDrawerMenu`, `WAWebProductCatalogCatalogDrawerSection`, `WAWebProductCatalogCatalogLinkDrawer`, `WAWebProductCatalogDetailDrawerMenu`, `WAWebProductCatalogFetchStateTopBar`, `WAWebProductCatalogLinkIcon`, `WAWebProductCatalogLinkText`, `WAWebProductCatalogList`, `WAWebProductCatalogListItem`, `WAWebProductCatalogProductDetailsDrawer`, `WAWebProductCatalogProductDetailsInfo`, `WAWebProductCatalogProductLinkDrawer`, `WAWebProductCatalogProductListDrawer`, `WAWebProductCatalogProductListDrawerHeader`, `WAWebProductCatalogProductMoreInformationDrawer`, `WAWebProductCatalogProductPriceInfoText`, `WAWebProductCatalogProductTile`, `WAWebProductCatalogReportProductChoicePopup`, `WAWebProductCatalogReportProductReasonPopup`, `WAWebProductCatalogSelectableProductItem`, `WAWebProductCollectionCatalogViewDrawer`, `WAWebProductCollectionCollectionContentDrawer`, `WAWebProductCollectionCollectionListItem`, `WAWebProductCollectionCollectionsRejectTranslations`, `WAWebProductCollectionsList`, `WAWebProductDetailsInfoVariants`, `WAWebPttMicrophonePermissionDialogLoader`, `WAWebQrCodeWaLogo`, `WAWebQrCodeWithWaLogo`, `WAWebQrRegistrationLink`, `WAWebQrRegistrationScreen`, `WAWebQuotedMsgWrapper`, `WAWebReactionPillsContainer`, `WAWebReactionsBubbleContainer`, `WAWebReactionsBubbleWrapper`, `WAWebReactionsListeners`, `WAWebReportNewsletterPopup`, `WAWebReportNewsletterPostPopup`, `WAWebRightClickReactionBarContainer`, `WAWebRootNewGroupFlow`, `WAWebSearchHighlightTermsContext`, `WAWebSendOrRequestPaymentMessage`, `WAWebSendReactionsTrayContainer`, `WAWebSendReactionsTrayNewsletterContainer`, `WAWebShapeContainer`, `WAWebShortcakePasskeyPrompt`, `WAWebShortcakePasskeyScreen`, `WAWebSimplifiedPaymentHeader`, `WAWebSplitMessageLegacyHoverListeners`, `WAWebSplitMessageWrapper`, `WAWebStatusDrawerFlow`, `WAWebStatusProfilePhotoRingWrapper`, `WAWebStickerPackDetailsFlow`, `WAWebStopSyncContactToAddressbookPopup`, `WAWebSuggestionsPanelContainer`, `WAWebSuspiciousConsumerCard`, `WAWebTeeBotGroupTeeAddedModal`, `WAWebTextGroupMentionWrapperMutatorComponent`, `WAWebTextMentionWrapperMutatorComponent`, `WAWebUnifiedResponseCitationRenderers`, `WAWebUnifiedResponseMediaRenderers`, `WAWebUnifiedResponseNodeRenderers`, `WAWebUprPaymentBubble`, `WAWebUsernameContactField`, `WAWebUsernamePhoneNumberMismatchModal`, `WAWebUsernameRevocationBanner`, `WAWebVideoLinkPreviewContainer`, `WAWebVideoPortalingRoot`, `WAWebWaBrandArrowRightIconWrapper`, `WAWebWindowSizeProvider`, `WAWebWrapperEphemeralInfoButton`, `WAWebWrapperGroupProfilePicture`, `WAWebWrapperListeners`, `WAWebWrapperQuickActionButton`, `WAWebWrapperReactionsQuickActionButton`, `WAWebWrapperSystemBubble`, `WAWebWrapperTailIcon`, `WAWebYoutubeVideoPlayerRenderer`, `WDSDialogManager`, `WDSSurfaceProvider`, `WDSTextContainer`, `WDSToastProvider`
