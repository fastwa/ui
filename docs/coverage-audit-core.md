# Coverage audit: conversation core

Every `*.react` module in the capture outside calls, communities and settings (see [coverage-audit.md](coverage-audit.md)), excluding icons, illustrations and lazy `*Loadable` bodies: 1,658 modules.

| Status | Count |
|---|---|
| Ported (module cited in kit source) | 311 |
| Equivalent in kit (reviewed one by one) | 20 |
| Area covered by a kit component (matched by name; **not verified module by module**) | 515 |
| Not ported | 0 |
| Mapped to an area but with source strings missing from the kit | 0 |
| No own UI: primitives, layout, icons, hooks, handlers, infra | 225 |
| Out of scope: Business, payments, Channels, AI, login/pairing, third-party logos | 587 |

Copy that only exists for out-of-scope surfaces (Channels, Business, AI, ads) is ignored by the string check.

The "area covered" row is a keyword match from module name to the kit file that renders that area (for example every `*Emoji*` module to `emoji-picker.tsx`). It says where a module would live, not that its every state is reproduced.

## Not ported

None.

## Strings missing from the kit

Modules whose visible copy (fbt strings in the capture) is not found anywhere in the kit source: the state they render is not ported yet.


## Ported

- [x] `BaseTooltip`
- [x] `WAWebAccountTakeOverBanner`
- [x] `WAWebAddFavoriteButton`
- [x] `WAWebAddToListModal`
- [x] `WAWebAfterReadDurationPopup`
- [x] `WAWebAfterReadNux`
- [x] `WAWebAnnouncementsOnlyMsgBar`
- [x] `WAWebApp`
- [x] `WAWebAppLockConfirmationDialog`
- [x] `WAWebArchiveMenuItem`
- [x] `WAWebAttachMediaViewOnce`
- [x] `WAWebAttachMediaViewOnceNux`
- [x] `WAWebAttachMenuPopup`
- [x] `WAWebAttachMenuPopupItemQuiz`
- [x] `WAWebAvatarSpinner`
- [x] `WAWebBlockContactDialogV2`
- [x] `WAWebBlockedDrawer`
- [x] `WAWebBrigadingButterBar`
- [x] `WAWebCAPIGroupAboutModal`
- [x] `WAWebCagEventsAwarenessBanner`
- [x] `WAWebChat`
- [x] `WAWebChatButterbar`
- [x] `WAWebChatCell`
- [x] `WAWebChatCellV2`
- [x] `WAWebChatContact`
- [x] `WAWebChatContextMenuItemEditList`
- [x] `WAWebChatContextMenuItemPin`
- [x] `WAWebChatContextMenuItemUnlock`
- [x] `WAWebChatGroupSafetyCheckedMessagePreview`
- [x] `WAWebChatGroupSuspendedMessagePreview`
- [x] `WAWebChatInfoPhoneNumberVisibilityIndicator`
- [x] `WAWebChatLastMsg`
- [x] `WAWebChatListFilterListsDropdown`
- [x] `WAWebChatListFilters`
- [x] `WAWebChatListFiltersDynamic`
- [x] `WAWebChatListFiltersNewListButton`
- [x] `WAWebChatListSearch`
- [x] `WAWebChatLockArchivePopup`
- [x] `WAWebChatLockCodeModal`
- [x] `WAWebChatLockSetupCodeModal`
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
- [x] `WAWebChatlistItem`
- [x] `WAWebChatlistPanelFunctional`
- [x] `WAWebChatlistPanelFunctionalLegacy`
- [x] `WAWebChatlistResizeHandle`
- [x] `WAWebChatstateInfo`
- [x] `WAWebCheckBox`
- [x] `WAWebCheckBoxRound`
- [x] `WAWebCheckmarkInfoModal`
- [x] `WAWebClearChatPopup`
- [x] `WAWebClearSelectedChatsDropdownItem`
- [x] `WAWebComposeBox`
- [x] `WAWebComposeBoxPanelsMenu`
- [x] `WAWebContactEditAddInfoButtons`
- [x] `WAWebContactEditDrawer`
- [x] `WAWebContactEditDrawerLayoutV2`
- [x] `WAWebContactInfoCard`
- [x] `WAWebContactInfoLinkedSocialAccounts`
- [x] `WAWebContactMenuDropdown`
- [x] `WAWebContactPhoneNumberField`
- [x] `WAWebContactPhoneNumberFields`
- [x] `WAWebContactsModal`
- [x] `WAWebConversation`
- [x] `WAWebConversationLoadMoreMessages`
- [x] `WAWebConversationPanel`
- [x] `WAWebConversationPreview`
- [x] `WAWebConversationSpam`
- [x] `WAWebCopyLinkToast`
- [x] `WAWebCountrySelect`
- [x] `WAWebCountrySelectField`
- [x] `WAWebCreateOrEditListDrawer`
- [x] `WAWebDefaultEphemeralityDrawer`
- [x] `WAWebDefenseModeLockedInterstitial`
- [x] `WAWebDeleteChatDialogV2`
- [x] `WAWebDeleteContactPopup`
- [x] `WAWebDeleteMenuItem`
- [x] `WAWebDeleteSelectedChatsDropdownItem`
- [x] `WAWebDetailImage`
- [x] `WAWebDragAndDrop`
- [x] `WAWebDrawer`
- [x] `WAWebDrawerItem`
- [x] `WAWebE2EInfoModal`
- [x] `WAWebE2EInfoModalV2`
- [x] `WAWebEmoji`
- [x] `WAWebEmojiPanel`
- [x] `WAWebEmojiPanelContent`
- [x] `WAWebEmptyState`
- [x] `WAWebEmptyStateActionTile`
- [x] `WAWebEmptyStateModule`
- [x] `WAWebEphemeralKicNux`
- [x] `WAWebEphemeralNux`
- [x] `WAWebEventsDrawerEventCell`
- [x] `WAWebEventsInChatDrawer`
- [x] `WAWebEventsMessageComponent`
- [x] `WAWebExistingGroupPermissionsContent`
- [x] `WAWebExitAndDeleteGroupDialogV2`
- [x] `WAWebExportChatMenuItem`
- [x] `WAWebExpressionsPanelPicker`
- [x] `WAWebExternalLink`
- [x] `WAWebExternalLinkPopup`
- [x] `WAWebFacePile`
- [x] `WAWebFailedToSaveContactPopup`
- [x] `WAWebGroupAdminSelection`
- [x] `WAWebGroupCatchUpButton`
- [x] `WAWebGroupChatProfilePicture`
- [x] `WAWebGroupDescriptionBanner`
- [x] `WAWebGroupHistoryNewMemberAddDialog`
- [x] `WAWebGroupHistoryNewMemberToggleRow`
- [x] `WAWebGroupInfoCreatedBySection`
- [x] `WAWebGroupInfoIntegritySection`
- [x] `WAWebGroupInfoSubjectInput`
- [x] `WAWebGroupLinkResetConfirmationModal`
- [x] `WAWebGroupMembershipFormJoinStep`
- [x] `WAWebGroupMembershipFormPermissionsRow`
- [x] `WAWebGroupMembershipFormPermissionsRowText`
- [x] `WAWebGroupSafetyToolsModal`
- [x] `WAWebGroupsModal`
- [x] `WAWebGroupsV4InviteMsg`
- [x] `WAWebGuidePopup`
- [x] `WAWebHarmfulFileWarningModal`
- [x] `WAWebHdMark`
- [x] `WAWebHelpDrawer`
- [x] `WAWebInactiveTabConflict`
- [x] `WAWebJumpToButtons`
- [x] `WAWebKicNux`
- [x] `WAWebLabelEditInput`
- [x] `WAWebLabels`
- [x] `WAWebLabelsDropdown`
- [x] `WAWebLanguageDrawer`
- [x] `WAWebLeaveAndReportGroupModal`
- [x] `WAWebListChatListFilterRightClickMenu`
- [x] `WAWebLoadingScreen`
- [x] `WAWebLocaleManualUpdateButterbar`
- [x] `WAWebLockedChatsDrawer`
- [x] `WAWebLogoutLoadingScreen`
- [x] `WAWebLogoutReasonBanner`
- [x] `WAWebLongLinkPop`
- [x] `WAWebManagedAccountBanner`
- [x] `WAWebMarkAllChatsAsReadChatlistHeaderDropdownItem`
- [x] `WAWebMeTabSpeechBubble`
- [x] `WAWebMediaGallery`
- [x] `WAWebMediaGalleryView`
- [x] `WAWebMediaHubEmptyGalleryEntryPoint`
- [x] `WAWebMediaMissingModal`
- [x] `WAWebMediaMsgFailIcon`
- [x] `WAWebMediaNotReadableModal`
- [x] `WAWebMediaStickerPack`
- [x] `WAWebMediaUnsupportedModal`
- [x] `WAWebMediaVideo`
- [x] `WAWebMediaVideoLinkPreview`
- [x] `WAWebMemberLabelComponents`
- [x] `WAWebMembersRemovedAlert`
- [x] `WAWebMentionAllNuxModal`
- [x] `WAWebMessageAuthor`
- [x] `WAWebMessageCommunityCard`
- [x] `WAWebMessageCommunityEmptySubgroupWelcome`
- [x] `WAWebMessageCommunityGeneralChatAutoAddDisabledNotification`
- [x] `WAWebMessageCommunityGeneralChatWelcome`
- [x] `WAWebMessageCommunityLinkGroup`
- [x] `WAWebMessageCommunityLinkGroupTitle`
- [x] `WAWebMessageCommunitySubgroupWelcome`
- [x] `WAWebMessageCommunitySubgroupWelcomeTitle`
- [x] `WAWebMessageCommunityWelcomeAdmin`
- [x] `WAWebMessageCommunityWelcomeAdminTitle`
- [x] `WAWebMessageCommunityWelcomeMember`
- [x] `WAWebMessageCommunityWelcomeSubgroup`
- [x] `WAWebMessageComponent`
- [x] `WAWebMessageEditComposer`
- [x] `WAWebMessageEditModal`
- [x] `WAWebMessageGif`
- [x] `WAWebMessageGroupNotification`
- [x] `WAWebMessageGroupedSticker`
- [x] `WAWebMessageHistoryBundleMessage`
- [x] `WAWebMessageHoverBar`
- [x] `WAWebMessageLargeEmoji`
- [x] `WAWebMessageLiveLocation`
- [x] `WAWebMessageMeta`
- [x] `WAWebMessageMultiEmoji`
- [x] `WAWebMessageMultiVcard`
- [x] `WAWebMessageNotification`
- [x] `WAWebMessageNotificationCallLog`
- [x] `WAWebMessageQuarantined`
- [x] `WAWebMessageStaticSingleEmoji`
- [x] `WAWebMessageText`
- [x] `WAWebMessageVcard`
- [x] `WAWebMessageViewOnce`
- [x] `WAWebMidDrawerEmptyState`
- [x] `WAWebMixedMultiSelectBar`
- [x] `WAWebMsgSendFailIcon`
- [x] `WAWebMultiSelectChatList`
- [x] `WAWebMultiSelectDdm`
- [x] `WAWebMuteRow`
- [x] `WAWebName`
- [x] `WAWebNameGroupModal`
- [x] `WAWebNativeAppDownloadButton`
- [x] `WAWebNativeContactsNuxPopup`
- [x] `WAWebNewChatMsgCappingSendFailIcon`
- [x] `WAWebNewSubgroupSuggestionDrawer`
- [x] `WAWebNonMemberGroupMsgBar`
- [x] `WAWebOfflineButterbar`
- [x] `WAWebOfflineProgressButterbar`
- [x] `WAWebOfflineResumeProgressToastbar`
- [x] `WAWebOutContactInviteConfirmDialog`
- [x] `WAWebOutContactInviteFailureDialog`
- [x] `WAWebOutContactSmsInviteConfirmModal`
- [x] `WAWebPDFNErrorModals`
- [x] `WAWebPasscodeRemoval`
- [x] `WAWebPasscodeSetup`
- [x] `WAWebPinMessageModal`
- [x] `WAWebPinnedMessagesBanner`
- [x] `WAWebPipButton`
- [x] `WAWebPipFullscreenToggleButton`
- [x] `WAWebPipSharedVideoPlayer`
- [x] `WAWebPipVideoControls`
- [x] `WAWebPopover`
- [x] `WAWebPrimaryButterbar`
- [x] `WAWebPsaBlockContactPopup`
- [x] `WAWebPttAudioMediaState`
- [x] `WAWebPttAudioPlayer`
- [x] `WAWebQuarantinedAttachmentInterstitial`
- [x] `WAWebQuotedMsg`
- [x] `WAWebReactionCellDetailThumb`
- [x] `WAWebReactionDetailsList`
- [x] `WAWebReactionDetailsListItem`
- [x] `WAWebReactionDetailsPane`
- [x] `WAWebRemoveLinkJoinedMembersModal`
- [x] `WAWebReportContactDialogV2`
- [x] `WAWebReportGroupDialogV2`
- [x] `WAWebReportPopupBase`
- [x] `WAWebReportSpamPopup`
- [x] `WAWebReportToAdminPopup`
- [x] `WAWebResumeButterbar`
- [x] `WAWebRichTextField`
- [x] `WAWebSafetyToolsModal`
- [x] `WAWebScheduleMessageButton`
- [x] `WAWebScheduledChatPreview`
- [x] `WAWebScheduledMsgLimitDialog`
- [x] `WAWebScreenLockChatlistHeaderDropdownItem`
- [x] `WAWebScreenLockDrawer`
- [x] `WAWebSearchZeroState`
- [x] `WAWebSecurityDrawer`
- [x] `WAWebSelect`
- [x] `WAWebSelectAllMenuBarItem`
- [x] `WAWebSelectContactsExceptModal`
- [x] `WAWebSelectModal`
- [x] `WAWebSendFeedbackModal`
- [x] `WAWebSharableEventLinkDialogs`
- [x] `WAWebSharableEventNavBarItem`
- [x] `WAWebSharePhoneNumberModal`
- [x] `WAWebShowExternalStickerFavoriteErrorToast`
- [x] `WAWebSmsRegistrationConfirmation`
- [x] `WAWebSmsRegistrationPhoneNumberInput`
- [x] `WAWebSmsRegistrationSubtitle`
- [x] `WAWebSpoiler`
- [x] `WAWebStatusImageRing`
- [x] `WAWebStatusLastPostPreview`
- [x] `WAWebStatusSelectContactsModal`
- [x] `WAWebStatusTabHeader`
- [x] `WAWebSticker`
- [x] `WAWebStickerDetailsStickerPackInfo`
- [x] `WAWebStickerPackDrawerButton`
- [x] `WAWebStickerPackInfoDetailsDrawerModal`
- [x] `WAWebStickerPanel`
- [x] `WAWebStickerPanelContent`
- [x] `WAWebStickerPanelContentStickerItem`
- [x] `WAWebStickerSuggestionResults`
- [x] `WAWebStickersDetailsDrawerModal`
- [x] `WAWebSubgroupJoinModal`
- [x] `WAWebSubgroupSwitcherButton`
- [x] `WAWebSupportChatConfirmationModal`
- [x] `WAWebSupportOfflinePopUp`
- [x] `WAWebSuspendedGroupModal`
- [x] `WAWebSuspendedGroupModalV2`
- [x] `WAWebSuspendedOrTerminatedGroupMsgBarV2`
- [x] `WAWebSuspiciousLinkPopup`
- [x] `WAWebTempBanScreen`
- [x] `WAWebText`
- [x] `WAWebTextBubble`
- [x] `WAWebTextBubbleMeta`
- [x] `WAWebTextBubbleRow`
- [x] `WAWebTextLineClamp`
- [x] `WAWebTosGatedModal`
- [x] `WAWebUnknownContactSection`
- [x] `WAWebUserSubtitle`
- [x] `WAWebVcardModalDetails`
- [x] `WAWebVcardWidChoiceModal`
- [x] `WAWebVideo`
- [x] `WAWebVideoPlaybackSpeedButton`
- [x] `WAWebViewOnceSunset`
- [x] `WAWebViewRepliesThreadsModal`
- [x] `WAWebWallpaperDrawer`
- [x] `WAWebWebSearchPopup`
- [x] `WAWebWhatsNewModal`
- [x] `WDSActionTile`
- [x] `WDSActionTileGroup`
- [x] `WDSDatePicker`
- [x] `WDSDatePickerTextFieldTrigger`
- [x] `WDSDialog`
- [x] `WDSDialogProfilePhoto`
- [x] `WDSShortcut`
- [x] `WebView`

## Equivalent in kit

- `WAWebCarousel`: media-viewer.tsx thumbnail strip
- `WAWebChatIcons`: chat-list.tsx ChatListItemActions (muted, pinned, unread icons)
- `WAWebEventPreviewBlock`: message-media.tsx EventMessage
- `WAWebLegacyEventDetailsFromList`: message-media.tsx EventMessage
- `WAWebListItem`: list.tsx ListItem
- `WAWebListSuggestionsPanel`: chat-app chat list filters
- `WAWebMap`: message-media.tsx location message
- `WAWebMentionsPluginResult`: composer.tsx mention list
- `WAWebNewChatMenuBarItem`: chat-app sidebar header New chat button
- `WAWebPersonRow`: contact-picker.tsx row
- `WAWebPtvDownloadState`: message-media.tsx MediaDownloadOverlay
- `WAWebRollerCounter`: badge.tsx counter
- `WAWebSharableEventInviteActionList`: message-media.tsx EventMessage
- `WAWebSharableEventInviteCover`: message-media.tsx EventMessage
- `WAWebSharableEventInviteCoverFrame`: message-media.tsx EventMessage
- `WAWebSuggestedLists`: chat-app chat list filters (Favorites list)
- `WAWebViewRepliesLabel`: reply-preview.tsx
- `WDSActionListItem`: list.tsx ListItem
- `WDSBasicListItem`: list.tsx ListItem
- `WDSTextListItem`: list.tsx ListItem

## Area covered by a kit component

### message-bubble.tsx (51)

`WAWebAddOnBubble`, `WAWebAutomatedGreetingMessageText`, `WAWebChatMessage`, `WAWebChatMsgSymbol`, `WAWebConversationBackground`, `WAWebConversationMsgs`, `WAWebConversationMsgsMenuV2`, `WAWebConversationPanelMultiSelectBar`, `WAWebFailedMessageEditResendModal`, `WAWebFailedMessageModal`, `WAWebGroupHistorySendMessagesModal`, `WAWebInteractiveBubble`, `WAWebInteractiveMessageCarousel`, `WAWebMessageBubbleHiddenText`, `WAWebMessageButtons`, `WAWebMessageCheckbox`, `WAWebMessageCiphertext`, `WAWebMessageCommunityEmptySubgroupWelcomeTitle`, `WAWebMessageCommunityGeneralChatWelcomeTitle`, `WAWebMessageCommunityWelcomeMemberTitle`, `WAWebMessageContentBox`, `WAWebMessageDisclaimerText`, `WAWebMessageEditActionsModal`, `WAWebMessageEditMsgPreview`, `WAWebMessageForwardedIndicator`, `WAWebMessageHistoryNoticeMessage`, `WAWebMessageList`, `WAWebMessageLocation`, `WAWebMessagePicture`, `WAWebMessageRow`, `WAWebMessageTextBody`, `WAWebMessageTextBubble`, `WAWebMessageTopIndicatorText`, `WAWebMsgFailIcon`, `WAWebMsgPreview`, `WAWebOversizedMessage`, `WAWebReportMsgPopup`, `WAWebReportedMsg`, `WAWebScheduledMsgsReviewText`, `WAWebSplitMessageInteractions`, `WAWebSplitMessageSelectionCheckbox`, `WAWebSplitMessageTail`, `WAWebStarredMsg`, `WAWebStarredMsgTitle`, `WAWebTextBubbleActionButtons`, `WAWebTextBubbleAuthorAnnotation`, `WAWebTextBubbleChevron`, `WAWebTextBubbleContent`, `WAWebTextBubbleFailIcon`, `WAWebTrackableMessageComponent`, `WAWebUnifiedResponseBubble`

### message-media.tsx / message-attachments.tsx (49)

`WAWebAlbumMessageComponent`, `WAWebChatInfoMediaSection`, `WAWebChatLastMsgMediaThumb`, `WAWebChatQuotedMsgThumbnailIcon`, `WAWebContactImage`, `WAWebDocStateControls`, `WAWebFilePicker`, `WAWebGroupChatImage`, `WAWebIcDocBaseIcon`, `WAWebImageCarousel`, `WAWebInstantQuotedMsgThumbnailIcon`, `WAWebMediaAlbumGrid`, `WAWebMediaAutoDownloadDrawer`, `WAWebMediaAutoDownloadQualityDrawer`, `WAWebMediaBubble`, `WAWebMediaDocument`, `WAWebMediaHubFooterEntryPoint`, `WAWebMediaHubLoadingSkeletons`, `WAWebMediaHubNavBarItem`, `WAWebMediaLinkPreview`, `WAWebMediaLinkPreviewDescription`, `WAWebMediaLinkPreviewImage`, `WAWebMediaLinkPreviewImageLayout`, `WAWebMediaLinkPreviewTitle`, `WAWebMediaMsgPreview`, `WAWebMediaMsgPreviewQuotedMsgThumbnailIcon`, `WAWebMediaMsgTooLargeFailIcon`, `WAWebMediaNeedPokeModal`, `WAWebMediaStage`, `WAWebMediaStateControlDownload`, `WAWebMediaStateControls`, `WAWebMediaThumbnail`, `WAWebMediaTimeLeftEta`, `WAWebMediaUploadQualityDrawer`, `WAWebMessageAlbumRow`, `WAWebMessageLoadingMedia`, `WAWebMessageThumbShadeTop`, `WAWebMessageVcardDocument`, `WAWebMsOfficeDocIcon`, `WAWebPDFNHeaderImage`, `WAWebProfileImage`, `WAWebQuotedMsgQuotedMedia`, `WAWebRenderAlbumPreviewIcon`, `WAWebRenderDocumentPreviewIcon`, `WAWebSocialMediaTrustSignals`, `WAWebStackedCirclesImage`, `WAWebStatusThumbnail`, `WAWebVideoAvatarContent`, `WAWebVideoPreview`

### context-menu.tsx / dropdown-menu.tsx (45)

`WAWebActionMenuItem`, `WAWebArchivedChatlistHeaderDropdownItem`, `WAWebCellMenuItem`, `WAWebChatCellContextMenuV2`, `WAWebChatContextMenuItemAddContact`, `WAWebChatContextMenuItemArchive`, `WAWebChatContextMenuItemBlock`, `WAWebChatContextMenuItemDelete`, `WAWebChatContextMenuItemLock`, `WAWebChatContextMenuItemMarkUnread`, `WAWebChatContextMenuItemMute`, `WAWebChatContextMenuItemViewInfo`, `WAWebChatListFilterLabelsDropdownMenu`, `WAWebChatListMenuItem`, `WAWebChatlistHeaderDropdown`, `WAWebComposeBoxPanelsMenuButton`, `WAWebDropdown`, `WAWebDropdownItem`, `WAWebDropdownItemSeparator`, `WAWebDropdownV2`, `WAWebGroupMenuDropdown`, `WAWebListsChatlistHeaderDropdownItem`, `WAWebLogoutChatlistHeaderDropdownItem`, `WAWebMarkUnreadMenuItem`, `WAWebMenu`, `WAWebMenuBar`, `WAWebMenuItem`, `WAWebMessageMenu`, `WAWebMultiSelectAddToListMenuItem`, `WAWebMuteMenuItem`, `WAWebNewGroupChatlistHeaderDropdownItem`, `WAWebPanelsMenu`, `WAWebPanelsMenuTab`, `WAWebPanelsMenuTabMarker`, `WAWebPerformantMenu`, `WAWebPinMenuItem`, `WAWebQuickRepliesChatlistHeaderDropdownItem`, `WAWebSelectChatsChatlistHeaderDropdownItem`, `WAWebSelectMenuItem`, `WAWebStarredChatlistHeaderDropdownItem`, `WAWebStaticMenuItem`, `WAWebSwitchMenuItem`, `WAWebUimUieMenu`, `WDSMenu`, `WDSMenuItem`

### primitives (button/badge/checkbox/...) (43)

`WAWebAndroidTabletIllustration`, `WAWebAnimatedPillWidth`, `WAWebBadge`, `WAWebBaseShimmerComponents`, `WAWebButton`, `WAWebChatInstantPill`, `WAWebChevronButton`, `WAWebCommandPaletteInput`, `WAWebConnectedPillButtons`, `WAWebCountryPhoneNumberInput`, `WAWebDebouncedLoadingScreen`, `WAWebExpandableText`, `WAWebFlatListLoadingSpinnerItem`, `WAWebHdDownloadButton`, `WAWebIconButton`, `WAWebIconTabs`, `WAWebInactiveTabRedirectOnMount`, `WAWebListButton`, `WAWebManageListButton`, `WAWebMentionPill`, `WAWebOpenMeTab`, `WAWebPhoneNumberInput`, `WAWebPill`, `WAWebProgressBar`, `WAWebProgressRing`, `WAWebRadio`, `WAWebResponsesListShimmer`, `WAWebSharableEventNewBadgeTag`, `WAWebSignupLoadingSpinner`, `WAWebSpinner`, `WAWebTabs`, `WAWebUnstyledButton`, `WDSBadge`, `WDSBaseCheckbox`, `WDSBaseRadio`, `WDSButton`, `WDSChip`, `WDSListItemSwitchAddOn`, `WDSSpinner`, `WDSSpinnerElement`, `WDSSwitch`, `WDSText`, `WDSTextField`

### system-message.tsx / alert-banner.tsx / toast.tsx (40)

`WAWebActionToast`, `WAWebBanner`, `WAWebButterbar`, `WAWebChatUnreadAnnotation`, `WAWebConversationBanner`, `WAWebConversationNewBanner`, `WAWebConversationPanelBanner`, `WAWebCoolOffNuxBanner`, `WAWebDivider`, `WAWebEphemeralAfterReadKicNux`, `WAWebErrorTooltip`, `WAWebEventDateBlock`, `WAWebLoggedOutBanner`, `WAWebMessageDateMarker`, `WAWebMessageHistoryBundleInfoNotification`, `WAWebMessageStickyDateMarker`, `WAWebMessageUnread`, `WAWebNoticeButterbar`, `WAWebNuxBannerText`, `WAWebNuxBanners`, `WAWebNuxCoachmark`, `WAWebOpenEphemeralKicNux`, `WAWebPinnedMessagesBannerBody`, `WAWebReportToAdminNewReportBanner`, `WAWebSubgroupSuggestionsBanner`, `WAWebToast`, `WAWebToastbar`, `WAWebTooltip`, `WAWebUimUieTooltip`, `WDSBanner`, `WDSDatePickerCalendarHeader`, `WDSDatePickerFooter`, `WDSDatePickerMonthYearTakeover`, `WDSDatePickerPopover`, `WDSDatePickerTrigger`, `WDSSectionDivider`, `WDSToast`, `WDSToastElements`, `WDSToastListDeferred`, `WDSTooltip`

### side-panel.tsx (36)

`WAWebChatInfoActionButton`, `WAWebChatInfoDescriptionSection`, `WAWebChatInfoDrawerBlock`, `WAWebChatInfoDrawerRow`, `WAWebChatInfoDrawerSection`, `WAWebChatInfoExpandButton`, `WAWebChatInfoStarredCount`, `WAWebCommonGroupInfoDescriptionSection`, `WAWebContactEditDrawerLayoutV1`, `WAWebContactInfoCardRenderMsg`, `WAWebDefaultAddProfilePicture`, `WAWebDefaultProfilePicture`, `WAWebDrawerBlock`, `WAWebDrawerBody`, `WAWebDrawerButton`, `WAWebDrawerButtonRefreshed`, `WAWebDrawerHeader`, `WAWebDrawerResolver`, `WAWebDrawerSection`, `WAWebDrawerSectionRefreshed`, `WAWebExistingGroupPermissionsDrawer`, `WAWebGlobalChatThemeDrawer`, `WAWebGroupInfoEventsSection`, `WAWebGroupInfoPhoto`, `WAWebGroupInfoSeparator`, `WAWebInitialsProfilePicture`, `WAWebLabelsInfoDrawerLabelWell`, `WAWebLoadingDrawer`, `WAWebMsgDrawer`, `WAWebNewChatDrawer`, `WAWebNewGroupPermissionsDrawer`, `WAWebProfileNavBarItem`, `WAWebProfilePicPicker`, `WAWebSecurityDrawerSection`, `WDSProfilePhoto`, `WDSProfilePhotoSegmentedRing`

### contact-picker.tsx (33)

`WAWebBlockContactPopup`, `WAWebCompactSelectionRow`, `WAWebContactPhoneNumberReadOnlyField`, `WAWebContactViewer`, `WAWebCountrySelectorPopup`, `WAWebDeleteSelectedChatsPopup`, `WAWebExitAndDeleteGroupPopup`, `WAWebGroupAddResultDialogs`, `WAWebGroupHistoryParticipantAvatarRow`, `WAWebGroupHistoryPostJoinConfirmPopup`, `WAWebGroupHistorySelectModalFooter`, `WAWebGroupInviteFailureDialog`, `WAWebGroupInviteLockModal`, `WAWebGroupInviteeList`, `WAWebGroupJoinModalBase`, `WAWebLeaveAndReportGroupModalV2`, `WAWebLoadingPhotoPicker`, `WAWebMemberLabelCreateUpdateModalPreview`, `WAWebMultiSelectContactList`, `WAWebMultiSelectListHotKeys`, `WAWebMultiSkinTonePicker`, `WAWebOpenGroupEmailInvites`, `WAWebOutContactInviteButton`, `WAWebParticipantsList`, `WAWebPerformantSelect`, `WAWebRenderGroupInvitePreviewIcon`, `WAWebReportContactPopup`, `WAWebReportGroupPopup`, `WAWebSelectButton`, `WAWebSelectModalFooter`, `WAWebUnblockContactDialogV2`, `WAWebUnjoinedGroupsModal`, `WDSButtonGroup`

### composer.tsx (rich text) (33)

`WAWebBlockQuoteMutatorComponent`, `WAWebBoldMutatorComponent`, `WAWebBulletedListItemMutatorComponent`, `WAWebBulletedListMutatorComponent`, `WAWebChatTextMentionMutatorComponent`, `WAWebCodeMutatorComponent`, `WAWebEmojiMutatorComponent`, `WAWebHighlightMutatorComponent`, `WAWebInlineCodeMutatorComponent`, `WAWebItalicMutatorComponent`, `WAWebLexicalTypeAheadList`, `WAWebLexicalTypeAheadRow`, `WAWebLexicalWAWebMenu`, `WAWebLinkMutatorComponent`, `WAWebLongLinkMutatorComponent`, `WAWebMentionAllMutatorComponent`, `WAWebMentionMutatorComponent`, `WAWebMentionMutatorComponentBase`, `WAWebNumberedListItemMutatorComponent`, `WAWebNumberedListMutatorComponent`, `WAWebPhoneNumberMutatorComponent`, `WAWebRichTextFieldEmojiTextBlock`, `WAWebRichTextHeading`, `WAWebRichTextInput`, `WAWebRichTextInputContentEditable`, `WAWebShortNameTextMentionMutatorComponent`, `WAWebSpoilerMutatorComponent`, `WAWebStrikethroughMutatorComponent`, `WAWebSuspiciousLinkMutatorComponent`, `WAWebTextMentionMutatorComponent`, `WAWebWDSRichTextField`, `WDSRichTextField`, `WDSRichTextShell`

### dialog.tsx (25)

`WAWebAddToFavoritesModal`, `WAWebConfirmLogoutDialogV2`, `WAWebConfirmLogoutModal`, `WAWebConfirmPopup`, `WAWebConfirmationModal`, `WAWebDownloadLogsPopup`, `WAWebEventsRSVPPopup`, `WAWebIconPopup`, `WAWebKeepInChatWarningDialog`, `WAWebKeyboardShortcutsPopup`, `WAWebLoadingConfirmPopup`, `WAWebLoadingModal`, `WAWebModal`, `WAWebModalsListModal`, `WAWebMutePopup`, `WAWebOpenWhatsNewDialog`, `WAWebPDFNModal`, `WAWebPDFNWhatsAppModal`, `WAWebPhotoViewerModal`, `WAWebThemePopup`, `WAWebUnexpectedFatalErrorModal`, `WAWebUserConfirmationModal`, `WDSConfirmDialog`, `WDSConfirmDialogVerificationField`, `WDSIntroDialog`

### chat-list.tsx (23)

`WAWebCellFrame`, `WAWebCellFrameV2`, `WAWebCellV2`, `WAWebChatArchivedEntryPoint`, `WAWebChatListEncryptionInfoDialog`, `WAWebChatListTimestamp`, `WAWebChatTimestamp`, `WAWebChatUnreadCount`, `WAWebChatlistBanners`, `WAWebChatlistFunctional`, `WAWebChatlistHeaderV2`, `WAWebChatlistPanelDrawerButton`, `WAWebChatlistPanelNuxBanners`, `WAWebChatlistWrappedItem`, `WAWebChatsNavBarItem`, `WAWebFavoriteCell`, `WAWebListFilterButton`, `WAWebNuxQuickPromotionChatListBanner`, `WAWebOutContactCell`, `WAWebSelectModalSelectedChatList`, `WAWebUpcomingEventCell`, `WAWebWindowsArchivedChatsNavBarItem`, `WAWebWindowsLockedChatsNavBarItem`

### voice-message.tsx / audio-recorder.tsx (17)

`WAWebPttAudioBody`, `WAWebPttAudioBubble`, `WAWebPttAudioMessageComponent`, `WAWebPttAudioStatus`, `WAWebPttAudioStatusBadge`, `WAWebPttCancelButton`, `WAWebPttCloseButton`, `WAWebPttComposer`, `WAWebPttComposerRangeInput`, `WAWebPttComposerWaveform`, `WAWebPttMessageComponent`, `WAWebPttMessageWaveform`, `WAWebPttMicrophoneRecovery`, `WAWebPttPauseResumeRecordingButton`, `WAWebPttPlayPauseButton`, `WAWebPttSendButton`, `WAWebPttStartRecordingButton`

### status.tsx (15)

`WAWebChatHeaderTextStatusBubble`, `WAWebHeaderStatus`, `WAWebStatusCell`, `WAWebStatusChatlistRing`, `WAWebStatusDrawer`, `WAWebStatusHoverPrefetch`, `WAWebStatusList`, `WAWebStatusListHeader`, `WAWebStatusLoadingRingOverlay`, `WAWebStatusMainPane`, `WAWebStatusMainPaneEntry`, `WAWebStatusMentionRenderMsg`, `WAWebStatusNavBarItem`, `WAWebStatusProfilePhotoRing`, `WAWebStatusRingProfilePhoto`

### sticker-picker.tsx (12)

`WAWebAttachMenuPopupItemStickers`, `WAWebControlledAnimatedSticker`, `WAWebMessageGroupedStickerCheckbox`, `WAWebMessageStickerBubble`, `WAWebMessageStickerMediaControl`, `WAWebStickerCreateButton`, `WAWebStickerPanelContentDiscoveryDeferred`, `WAWebStickerPanelContentEmpty`, `WAWebStickerPanelContentStickerPackStickersFavorite`, `WAWebStickerPanelContentStickerPackStickersRecentMd`, `WAWebStickerPanelContentStickerSearchResultsScrollGrid`, `WAWebStickerPanelContentStickersScrollGridPresentational`

### emoji-picker.tsx / emoji.tsx (11)

`WAWebEmojiGridPicker`, `WAWebEmojiPanelContentEmojiRow`, `WAWebEmojiPanelContentSectionScrollList`, `WAWebEmojiPanelMenuSectionIcon`, `WAWebEmojiPanelMenuSectionTab`, `WAWebEmojiPickerOption`, `WAWebEmojiRowPicker`, `WAWebEmojiSkinTonePicker`, `WAWebEmojiText`, `WAWebMessageAnimatedEmoji`, `WAWebReactionEmoji`

### attach-menu.tsx (10)

`WAWebAttachMediaViewOnceInChat`, `WAWebAttachMenuBarItem`, `WAWebAttachMenuPopupItemAudio`, `WAWebAttachMenuPopupItemCamera`, `WAWebAttachMenuPopupItemContacts`, `WAWebAttachMenuPopupItemDocuments`, `WAWebAttachMenuPopupItemPhotos`, `WAWebAttachMenuPopupItemPolls`, `WAWebAttachMenuPopupItemQuestion`, `WAWebAttachMenuPopupItemQuickReplies`

### chat-search.tsx / search-input.tsx (10)

`WAWebMenuSearch`, `WAWebMessageForwardedIndicatorSearchTheWeb`, `WAWebMultiSearchModal`, `WAWebSearchFilterChip`, `WAWebSearchPluginBingIconIcon`, `WAWebSearchPluginGoogleIconIcon`, `WAWebSearchTheWebModal`, `WAWebSearchZeroStateRecentSearchItem`, `WAWebSelectModalSearchBox`, `WDSSearchBar`

### media-viewer.tsx (10)

`WAWebGalleryMsg`, `WAWebLoadingMediaViewer`, `WAWebMediaGalleryHeader`, `WAWebPipCloseButton`, `WAWebPipFloatingMsgVideoPlayer`, `WAWebPipFloatingVideoPlayer`, `WAWebPipMsgVideoPlayer`, `WAWebPipOverlay`, `WAWebPipShade`, `WAWebPipVideoRefControls`

### chat-header.tsx / typing-indicator.tsx (9)

`WAWebChatSubtitleText`, `WAWebCommonGroupSubtitle`, `WAWebGroupSubtitle`, `WAWebLabelChatHeaderButton`, `WAWebMessageBubbleTypingIndicator`, `WAWebMessageKeptBySubtitle`, `WAWebReportedMsgSubtitle`, `WAWebTypingIndicator`, `WAWebTypingIndicatorRecording`

### message-attachments.tsx (link preview) (8)

`WAWebActionLinkButterbar`, `WAWebContactInfoLinkedAccountRow`, `WAWebCopyLinkButton`, `WAWebForwardedInfoHeaderLink`, `WAWebMessageEditLinkPreviewPanel`, `WAWebSendLinkButton`, `WAWebUnifiedResponseLinkifiedText`, `WDSTextualLink`

### composer.tsx (7)

`WAWebComposeBoxPopupPanel`, `WAWebComposeBoxPopupPanels`, `WAWebComposeBoxSendButton`, `WAWebDeleteUnblockMsgBar`, `WAWebMessageComposer`, `WAWebSuspendedGroupMsgBar`, `WAWebTerminatedGroupMsgBar`

### reaction-picker.tsx (6)

`WAWebAddReactionPill`, `WAWebReactionDetailsPaneTitle`, `WAWebReactionsBubble`, `WAWebReactionsPanel`, `WAWebSendReactionsTray`, `WAWebSendReactionsTrayV2`

### gif-picker.tsx (6)

`WAWebGifPanel`, `WAWebGifPanelGifPreview`, `WAWebGifPanelGifSearch`, `WAWebGifPanelMenuSectionIcon`, `WAWebGifPanelMenuSectionTab`, `WAWebMessageGifState`

### shortcuts-dialog.tsx (5)

`WAWebCommandPalette`, `WAWebKeyboardHotKeys`, `WAWebKeyboardListHotKeys`, `WAWebKeyboardShortcut`, `WAWebKeyboardTopLevelHotKeys`

### reply-preview.tsx (3)

`WAWebQuotedMsgAdminGroupName`, `WAWebQuotedMsgContent`, `WAWebStatusLoadingQuoted`

### nav-rail.tsx (2)

`WAWebFeedbackNavBarItem`, `WAWebMeTabNavBarItem`

### poll-composer.tsx (2)

`WAWebPollOptionImage`, `WAWebQuestionReplyQuotedMessage`

### message-info.tsx / message-status.tsx (1)

`WAWebChatMsgAck`

### expression-panel.tsx (1)

`WAWebComposeBoxExpressionPanels`

### media-composer.tsx (1)

`WAWebMessageCaption`

### avatar.tsx (1)

`WAWebPhotoCaptureCameraRecovery`

## No own UI

`BaseBadge`, `BaseButton`, `BaseButtonV3`, `BaseCellLayout`, `BaseCheckbox`, `BaseContextualLayer`, `BaseFocusRing`, `BaseHeading`, `BaseImage`, `BaseInlinePressable`, `BaseInput`, `BaseLink`, `BaseLinkV2`, `BaseMenu`, `BaseNestedPressableHack_DO_NOT_USE`, `BasePopover`, `BasePopoverDownEdgeArrow.svg`, `BasePopoverDownInsetArrow.svg`, `BasePopoverRightEdgeArrow.svg`, `BasePopoverRightInsetArrow.svg`, `BaseProfilePhoto`, `BaseRadio`, `BaseScrollableArea`, `BaseSvgImage`, `BaseSwitch`, `BaseTextInputV2`, `BaseTextV2`, `BaseTheme`, `BaseToast`, `BaseTooltipGroup`, `BaseView`, `BaseViewHideable`, `CheckmarkCircleFillIOS.svg`, `CometComponentWithKeyCommands`, `CometExceptionDialog`, `CometNoopExceptionDialog`, `CometPressable`, `CometPressableOverlay`, `CometThemeInfraBaseTheme`, `CometVirtualization`, `ExclamationmarkCircleFillIOS.svg`, `FDSTextContext_Old`, `FocusGroup`, `FocusRegion`, `FocusWithinHandler`, `MLCComposer`, `MLCHealthInstrumentationPlugin__INTERNAL`, `MLCInstrumentationPluginDeferred__INTERNAL`, `MLCInstrumentationPlugin__INTERNAL`, `MLCInteractionInstrumentationPlugin__INTERNAL`, `MLCTypingPerformancePlugin__INTERNAL`, `MagnifyingglassIOS.svg`, `Pressable`, `PressableText`, `ReactContextMenuEvent`, `ReactFocusEvent`, `ReactHoverEvent`, `ReactKeyboardEvent`, `ReactPressEvent`, `ReactUseEvent`, `RecoverableViolationWithComponentStack`, `ScreenReaderText`, `ServerHTML`, `VultureJSDeadComponent`, `WAWebAccessibility`, `WAWebAnimationGroupItem`, `WAWebAppInitializer`, `WAWebAttachMenuPopupItemEvents`, `WAWebBar`, `WAWebBox`, `WAWebCellRequest`, `WAWebChatAction`, `WAWebChatLisFunctionalPageNav`, `WAWebChatParticipantUtils`, `WAWebChatThemeCanvas`, `WAWebClickable`, `WAWebClickableLink`, `WAWebComposerPathfinderPlugin`, `WAWebConflict`, `WAWebContentPlaceholder`, `WAWebCopyPasteCopyable`, `WAWebCopyPasteCopyableArea`, `WAWebCopyPasteSelectable`, `WAWebDashes`, `WAWebEditorInitialSelectionPlugin`, `WAWebEditorInitialStatePlugin`, `WAWebEditorStatePlugin`, `WAWebEmojiPanelSearchResultsAnnouncement`, `WAWebEmojisPlugin`, `WAWebFailIcon`, `WAWebFavicon`, `WAWebFilledIcon`, `WAWebFlatList`, `WAWebFlex`, `WAWebFlexBox`, `WAWebFlexItem`, `WAWebFloatingToolbarPlugin`, `WAWebGroupInviteUtils`, `WAWebHatchCommandPickerPlugin`, `WAWebHeader`, `WAWebHelpItemIcon`, `WAWebHeroInteraction`, `WAWebIcPresentationIcon`, `WAWebIcSpreadsheetIcon`, `WAWebIdleComponent`, `WAWebImg`, `WAWebImgWithFallback`, `WAWebInstantCardPlaceholder`, `WAWebInstantStackRow`, `WAWebJsxSerializer`, `WAWebKeyboardRotateFocus`, `WAWebKeyboardRotateFocusArrows`, `WAWebKeyboardRotateFocusModal`, `WAWebL10NEnumeration`, `WAWebListIcon`, `WAWebListIconStacked`, `WAWebLottieSticker`, `WAWebMain`, `WAWebManageCollectionIntegrityBanner`, `WAWebMapPlaceholderIcon`, `WAWebMediaDocumentBubbleActions`, `WAWebMediaGalleryMediaCanvas`, `WAWebMembershipApprovalRequestsBanner`, `WAWebMentionsPlugin`, `WAWebMenuController`, `WAWebMessageBubbleActions`, `WAWebMessageNotificationHelpers`, `WAWebMessagePlaceholder`, `WAWebMessageSpacerText`, `WAWebMoveResizeComponent`, `WAWebMoveResizeDragArea`, `WAWebMoveResizeResizers`, `WAWebNuxCollectionsBanner`, `WAWebObjectFit`, `WAWebOrgNameWithIcon`, `WAWebPDFNContentElement`, `WAWebPDFNSanitizedSvg`, `WAWebPasswordInputWithEmojiSupport`, `WAWebPathfinder`, `WAWebPathfinderHeldBackScope`, `WAWebPathfinderLifecycleOwner`, `WAWebPinNotches`, `WAWebPnhSelfDisplayName`, `WAWebPopoverArrow`, `WAWebProxied`, `WAWebPttAudioFilePlaceholder`, `WAWebQuickActionSection`, `WAWebQuickPromotionSanitize`, `WAWebQuickRepliesPluginResult`, `WAWebRequestPhoneNumberMessage`, `WAWebRequestReviewReasonScreenDrawer`, `WAWebResizeObserver`, `WAWebRgbaCanvas`, `WAWebRichTextInputPlugins`, `WAWebRound`, `WAWebRoundShape`, `WAWebRow`, `WAWebSectionHeader`, `WAWebSelectableAvatar`, `WAWebShape`, `WAWebShapeIcon`, `WAWebSharableEventInviteActions`, `WAWebSolidColorGrid`, `WAWebSolidColorSwatch`, `WAWebSpacerText`, `WAWebSpoilerParticlesCanvas`, `WAWebSquircleIcon`, `WAWebSquircleStroke`, `WAWebStartup`, `WAWebStateHoc_DEPRECATED`, `WAWebStickerAnimationCanvas`, `WAWebStickerControlledAnimationCanvas`, `WAWebStickerLikeMsgPlaceholder`, `WAWebStickerOverlayAnimation`, `WAWebStickerReactionPlaceholder`, `WAWebStockWallpaperLayer`, `WAWebStrictMode`, `WAWebSubgroupSendRequestModal`, `WAWebSupportCarouselChevronBtn`, `WAWebSystemMessageWithSingleCTA`, `WAWebTPDummy`, `WAWebTag`, `WAWebTailInIcon`, `WAWebTextBubbleSpacer`, `WAWebTextFormatPreviewPlugin`, `WAWebTextFormatShortcutsPlugin`, `WAWebTextUtils`, `WAWebTimerHoc_DEPRECATED`, `WAWebTransitionPrimitive`, `WAWebTriangle`, `WAWebUimUie`, `WAWebUimUieItem`, `WAWebUnmountSignalHoc_DEPRECATED`, `WAWebVersionInfo`, `WAWebWaChatPsaIcon`, `WAWebWaLogoIcon`, `WAWebWaWordmarkIcon`, `WAWebWallpaperColorGrid`, `WAWebWhatsAppAppIcon`, `WAWebWindowsScalingControl`, `WAWebWorkDirectory`, `WDSBullet`, `WDSBulletList`, `WDSContextualLayer`, `WDSListItemPopoutAddOn`, `WDSMenuBarItem`, `WDSMenuBarItemWithWDSMenu`, `WDSSvgComponentBase`, `WDSTextLayout`, `WebPressable`, `WebViewHideable`, `XPlatReactFocusRegion`, `XmarkCircleFillIOS.svg`, `useDynamicVirtualizationMargin`, `useTimeoutStateSinceFirstMounting`, `useWAWebCagEventsAwarenessBanner`, `useWAWebCappingSubscriptionToast`, `useWAWebCappingWarningBanner`, `useWAWebConversationPanelFiller`, `useWAWebConversationPanelSelectionMenu`, `useWAWebGroupMembershipFormJoin`, `useWAWebIsReadyToShowStickers`, `useWAWebSharableEventNewChatPinnedItems`, `useWAWebTeeChatNotAvailableOnWebBanner`, `useWeightedScrollSpeedRef`

## Out of scope

`BaseAspectRatioContainer`, `BaseButtonInternal`, `BaseContextualLayerAnchorRoot`, `BaseContextualLayerDefaultContainer`, `BaseDOMContainer`, `BaseLinkInternal`, `BasePopoverSVGArrowContainer`, `BasePortal`, `BaseTextV2SpanWrapper`, `BaseTextV2TooltipWrapper`, `BaseThemeProvider`, `BaseToastContentWrapper`, `BaseTooltipTargetWrapper`, `CometErrorBoundary`, `CometKeyCommandWrapper`, `CometPressableOverlayContainer`, `CometThemeInfraBaseThemeContext`, `ErrorBoundary`, `GlobalVideoPortsProvider`, `HiddenSubtreeContextProvider`, `MLCMetadataContext`, `WAWebA2uiInteractiveBubble`, `WAWebAGMCtwaMessage`, `WAWebAGMSignupMessage`, `WAWebAcp2ComposerNotice`, `WAWebAcp2Drawer`, `WAWebAcp2DrawerView`, `WAWebAcp2SendFailIcon`, `WAWebAcp2SendFailView`, `WAWebActiveAccountInfoContext`, `WAWebAdCreationDropdownItem`, `WAWebAdaptiveLayoutContext`, `WAWebAdaptiveLayoutRoot`, `WAWebAddGroupParticipantGroupHistoryContext`, `WAWebAddGroupParticipantGroupHistoryContextProvider`, `WAWebAddOnBubblesContainer`, `WAWebAddToCartIcon`, `WAWebAdsCreationChatlistHeaderDropdownItem`, `WAWebAiHubNavBarItem`, `WAWebAiModeSelector`, `WAWebAlternateDeviceLinkingLink`, `WAWebAppContext`, `WAWebAppDownloadScreen`, `WAWebAppRootInteractionContext`, `WAWebAttachMenuPopupItemCatalog`, `WAWebAttachMenuPopupItemOrders`, `WAWebAttachMenuPopupPix`, `WAWebAttachMenuPopupUprPaymentRequest`, `WAWebAttachmentLoaderButton`, `WAWebBetaIcon`, `WAWebBetaNavBarItem`, `WAWebBizAGMCatalogCta`, `WAWebBizAGMFlowCta`, `WAWebBizAGMSignupHeader`, `WAWebBizAGMWebsiteCta`, `WAWebBizAIAppointmentsQEExposureRoot`, `WAWebBizAIQEExposureHost`, `WAWebBizAdCreationEntryPointModal`, `WAWebBizAdCreationLoadingFallback`, `WAWebBizAdCreationNavBarItem`, `WAWebBizAdCreationReturnBoundary`, `WAWebBizAdManagementLoadingFallback`, `WAWebBizAdsErrorPopup`, `WAWebBizAgentSmbOffboardingMsgBar`, `WAWebBizAgentTerminationModal`, `WAWebBizAgentTerminationMsgBar`, `WAWebBizAiBlockMsgBar`, `WAWebBizAiEditLearnBanner`, `WAWebBizAiMessageEditPostEditHintProvider`, `WAWebBizAiMessageEditPostEditHintSlot`, `WAWebBizAiMetaOneDialogHost`, `WAWebBizAiMetaOneUnavailableRequest`, `WAWebBizAiMuteUnmuteErrorDrawer`, `WAWebBizAiRepliesControlPopup`, `WAWebBizAiSmartComposerAccentFrame`, `WAWebBizAiSmartComposerStatusPlaceholder`, `WAWebBizBot1pLearnMore`, `WAWebBizBotLearnMoreContentData`, `WAWebBizBotTos`, `WAWebBizBotTosContent`, `WAWebBizBrandingLine`, `WAWebBizBroadcastCreationGate`, `WAWebBizBroadcastNavBarItem`, `WAWebBizBroadcastNewBroadcastFlowRouter`, `WAWebBizBroadcastProAudienceStatusProvider`, `WAWebBizBroadcastProDownloadProgressHost`, `WAWebBizBroadcastProReminderHost`, `WAWebBizBroadcastsChatlistHeaderDropdownItem`, `WAWebBizCatalogPreviewContainer`, `WAWebBizChatAssignmentAiRepliesModal`, `WAWebBizChatAssignmentForMultipleChatsAiRepliesModal`, `WAWebBizChatAssignmentModal`, `WAWebBizCoverPhotoPicker`, `WAWebBizCtwaContext`, `WAWebBizCtwaContextImagePreview`, `WAWebBizCtwaContextLargeImagePreview`, `WAWebBizCtwaContextPreviewIcon`, `WAWebBizCtwaContextSourceButton`, `WAWebBizCtwaContextThumbImage`, `WAWebBizCtwaContextVideoPreview`, `WAWebBizCtwaPreview`, `WAWebBizCtwaThumbnailImage`, `WAWebBizMerchantDetailsEntityTypePopup`, `WAWebBizMultiSelectProductList`, `WAWebBizNativeAdsDrawer`, `WAWebBizNativeAdsLoadingDrawer`, `WAWebBizNativeAdsTaskSession`, `WAWebBizNativeAdsTwoPhaseContainer`, `WAWebBizOpenBookingConfirmationDrawer`, `WAWebBizOpenOrderStatusDrawer`, `WAWebBizOrderExpansionModal`, `WAWebBizOrderPreview`, `WAWebBizProductInfo`, `WAWebBizSendCatalogLinkFlow`, `WAWebBizSendProductButton`, `WAWebBizSendProductLinkFlow`, `WAWebBizSignupConfirmationPopup`, `WAWebBizSuspiciousLabel`, `WAWebBizTemplateButtons`, `WAWebBizTemplateMessageFooter`, `WAWebBizToolsChatlistHeaderDropdownItem`, `WAWebBizToolsNavBarItem`, `WAWebBizTwoColumnLayout`, `WAWebBizVPVDebugOverlay`, `WAWebBizVPVTrackableMessageComponent`, `WAWebBlockBusinessDialogV2`, `WAWebBlockBusinessPopup`, `WAWebBookingConfirmationHeader`, `WAWebBookingConfirmationHeaderVisual`, `WAWebBotCommandMutatorComponent`, `WAWebBotCommandSuggestionResult`, `WAWebBotCommandSuggestions`, `WAWebBotConnectorActionCard`, `WAWebBotFeatureNotAvailable`, `WAWebBotFeedbackModal`, `WAWebBotFileCard`, `WAWebBotFileCardLayout`, `WAWebBotInlineImage`, `WAWebBotInvokeUpsellRow`, `WAWebBotLearnMore`, `WAWebBotMarkdownImage`, `WAWebBotNux`, `WAWebBotPluginCarouselChevronBtn`, `WAWebBotPluginCarouselWrapper`, `WAWebBotPluginMsgBubbleMeta`, `WAWebBotPostCard`, `WAWebBotReelsPluginLinkPreview`, `WAWebBotSecureCredentialRequestCard`, `WAWebBotShoppingItemCard`, `WAWebBotSourceReportDialog`, `WAWebBotSourceReportMenu`, `WAWebBotSpaceCard`, `WAWebBotSuggestions`, `WAWebBotSupportMsgBar`, `WAWebBotTaskCard`, `WAWebBroadcastDeliveringLabel`, `WAWebBroadcastDeliveringLabelView`, `WAWebBroadcastInsightsChip`, `WAWebBroadcastMenuDropdown`, `WAWebBroadcastMeta`, `WAWebBroadcastName`, `WAWebBroadcastStatusLabel`, `WAWebBroadcastSubtitle`, `WAWebBubbleAnimationWrapper`, `WAWebBusinessProfileCoverPhoto`, `WAWebBusinessProfileIconSection`, `WAWebCartIcon`, `WAWebCartQuantityControls`, `WAWebCatalogChatlistHeaderDropdownItem`, `WAWebCatalogLoadError`, `WAWebCatalogNuxBanners`, `WAWebCatalogProductRemovedNotice`, `WAWebChannelsChatlistHeaderDropdownItems`, `WAWebChannelsFilterEmptyState`, `WAWebChannelsFilterSearchFooter`, `WAWebChatAssignmentNux`, `WAWebChatCellDebugMenuItems`, `WAWebChatCheckboxWrapper`, `WAWebChatContextMenuItemEditLabel`, `WAWebChatListLeadStageFilter`, `WAWebChatThemeProvider`, `WAWebChatUnblockableContactWrapper`, `WAWebChatlistPageNavigation`, `WAWebChatlistPanelWrapper`, `WAWebChatlistTertiaryPillsRow`, `WAWebCoexEditDeleteAlertModal`, `WAWebCoexSystemMessageModalContent`, `WAWebCometRouterMetaManager`, `WAWebCommentsBubbleContainer`, `WAWebCommerceButton`, `WAWebCommonCartIconMenuBarItem`, `WAWebCommonQuantityControls`, `WAWebComplianceInfo`, `WAWebConsumerAddPixKeyFlow`, `WAWebConsumerMultiSelectBar`, `WAWebConsumerMultiSelectBarOverflowMenu`, `WAWebConsumerPaymentsHomeDrawer`, `WAWebConsumerPromotionsDrawer`, `WAWebConsumerPromotionsSection`, `WAWebConsumerSeeAllTransactionsDrawer`, `WAWebConsumerSharePixContactPicker`, `WAWebConsumerSharePixSentDialog`, `WAWebConsumerTransactionRow`, `WAWebConsumerTransparencyModalDialog`, `WAWebContactFormWrapper`, `WAWebContextMenuManager`, `WAWebConversationDeprecatedLidChatBanner`, `WAWebConversationPanelWrapper`, `WAWebConversationWrapper`, `WAWebCustomerManagerLoadingDrawer`, `WAWebCustomerManagerNavBarItem`, `WAWebCustomerManagerRoot`, `WAWebDOIntroPopup`, `WAWebDashDebugBubbleBadgeSlot`, `WAWebDeleteNewsletterMsgModal`, `WAWebDeleteRevokeMsgFlow`, `WAWebDesktopSharerContext`, `WAWebDesktopUpsellChatlistToastbar`, `WAWebDesktopUpsellQRCodeSlimBanner`, `WAWebDesktopUpsellSearchToastbar`, `WAWebDesktopUpsellWASquareIcon`, `WAWebDevOnlyBadge`, `WAWebDragIconWrapper`, `WAWebDrawerManager`, `WAWebEmailConfirmationModal`, `WAWebEmptyOrgChatCard`, `WAWebEnforcementPolicyDetailsModal`, `WAWebErrorBoundary`, `WAWebErrorBoundaryInstrumented`, `WAWebErrorBoundaryPopup`, `WAWebExternalBetaDrawerButton`, `WAWebFlatListContainer`, `WAWebFloatingMsgVideoPlayerRenderer`, `WAWebForwardedAiBotMessageInfoHeader`, `WAWebForwardedBotFallbackBubble`, `WAWebForwardedNewsletterMessageInfoActionButton`, `WAWebForwardedNewsletterMessageInfoHeader`, `WAWebGalaxyFlowResponseLastMsg`, `WAWebGalaxyFlowsNavBarUtils`, `WAWebGdprRequestOverrideModal`, `WAWebGifProviderLogo`, `WAWebGiphyIcon`, `WAWebGroupAgentConflictPopup`, `WAWebGroupAgentOwnerLabel`, `WAWebGroupAgentSecurityDialog`, `WAWebGroupHistoryBundleInfoContextProvider`, `WAWebGroupIncompatibleDeviceAddPopup`, `WAWebGroupInviteLinkFlow`, `WAWebGroupMembershipFormInviteBubbleActionLazy`, `WAWebGroupMetaAiIncompatibleVersionPopup`, `WAWebHDMediaIconWrapper`, `WAWebHatchApprovalBanner`, `WAWebHatchApprovalReviewEntry`, `WAWebHatchBackgroundApprovalBar`, `WAWebHatchBrowserTaskCard`, `WAWebHatchCvmPinComposerNotice`, `WAWebHatchCvmPinMsgBar`, `WAWebHatchCvmTransferringMsgBar`, `WAWebHatchLoadingDrawer`, `WAWebHeaderBusinessState`, `WAWebHistorySyncComponents`, `WAWebHistorySyncInProgressPopup`, `WAWebHistorySyncNoticeLoading`, `WAWebHistorySyncPausedPopup`, `WAWebImageSlide`, `WAWebImagineQuotedThumbnail`, `WAWebImagineURImage`, `WAWebImagineVideoGenerating`, `WAWebInAppSignupConfirmationHeader`, `WAWebInAppSignupConfirmationHeaderVisual`, `WAWebInAppSignupPromptHeader`, `WAWebInteractiveBloksWidget`, `WAWebInteractiveGalaxyFlowResponseMessage`, `WAWebInteractiveOrderQuotedMessage`, `WAWebInteractiveOrderStatusHeader`, `WAWebIntroPanelV2`, `WAWebKlipyIcon`, `WAWebLabelColorPanel`, `WAWebLandingFooter`, `WAWebLandingHeader`, `WAWebLazyLoadFailureSignal`, `WAWebLazyLoadLoading`, `WAWebLeadSublistRows`, `WAWebLimitSharingBlockedDueToAIAgent`, `WAWebLimitSharingBlockedDueToAIGroup`, `WAWebLimitSharingDisableConfirmationPopup`, `WAWebLimitSharingDrawer`, `WAWebLimitSharingInvokeBlockedPopup`, `WAWebLinkDeviceAndroidTablet`, `WAWebLinkDeviceApiCmdTooltip`, `WAWebLinkDeviceAppleTouchScreen`, `WAWebLinkDeviceAutoLogoutIFrame`, `WAWebLinkDeviceAutoLogoutToggle`, `WAWebLinkDeviceCodeView`, `WAWebLinkDeviceCommonComponents`, `WAWebLinkDeviceCommonInstructions`, `WAWebLinkDeviceInstructions`, `WAWebLinkDeviceInstructionsList`, `WAWebLinkDeviceMethod`, `WAWebLinkDevicePhoneNumber`, `WAWebLinkDevicePhoneNumberCodeCells`, `WAWebLinkDevicePhoneNumberCodeScreen`, `WAWebLinkDevicePhoneNumberEntryInput`, `WAWebLinkDevicePhoneNumberEntryScreen`, `WAWebLinkDeviceQrcode`, `WAWebLinkDeviceQrcodeLayout`, `WAWebLinkDeviceScreen`, `WAWebLinkDeviceScreenPrimaryButton`, `WAWebLinkDeviceWebRegistration`, `WAWebLoadingNewsletterPreviewModal`, `WAWebLoginPromptFooter`, `WAWebLogoInstagramColorIcon`, `WAWebLogoYoutubeIcon`, `WAWebLottieWrapper`, `WAWebMBSInboxOrderNotice`, `WAWebMacBetaUpsellToastbar`, `WAWebManageAddItemCta`, `WAWebManageAdsDropdownItem`, `WAWebManageAiHandoffButton`, `WAWebMastercardLogoIcon`, `WAWebMeTabFlow`, `WAWebMediaGenerationFailedContent`, `WAWebMediaLinkPreviewContainer`, `WAWebMemberLabelRenderer`, `WAWebMessageAIContentLabel`, `WAWebMessageAlbumWrapper`, `WAWebMessageAlbumWrapperGroupedSticker`, `WAWebMessageAlbumWrapperMenuContent`, `WAWebMessageComponentContext`, `WAWebMessageComponentWrapper`, `WAWebMessageContainer`, `WAWebMessageDebugPlaceholder`, `WAWebMessageDeeperContainer`, `WAWebMessageEditFlow`, `WAWebMessageHoverBarContainer`, `WAWebMessageHoverBarProvider`, `WAWebMessageNewsletterNotification`, `WAWebMessagePaidPartnershipDisclaimerText`, `WAWebMessageStickerLikeBubbleContainer`, `WAWebMessageThumbShadeBottom`, `WAWebMessageViaAdIndicator`, `WAWebMessageWrapper`, `WAWebMetaAICTABanner`, `WAWebMetaAIIcon`, `WAWebMetaAiSubtitle`, `WAWebMetaAiThreadCreatedRenderMsg`, `WAWebMetaAiThreadCreationMenuItem`, `WAWebMetaAiThreadEmojiAvatar`, `WAWebMetaAiThreadHeaderPhotoBadge`, `WAWebMetaBotNavBarItem`, `WAWebMetaOneEntryPoint`, `WAWebModalManagerImplWrapper`, `WAWebMultiStepFormPanel`, `WAWebMusicBubbleContent`, `WAWebMusicBubbleMessage`, `WAWebMusicLoadingRing`, `WAWebMusicLyricsPanel`, `WAWebMusicMarqueeTitle`, `WAWebMusicMessage`, `WAWebMusicMessageArtwork`, `WAWebMusicNewsletterAttribution`, `WAWebMusicSongUnavailableAlert`, `WAWebMusicUnavailableInCountryMessage`, `WAWebMusicVinylCard`, `WAWebNativeAdsExperimentInfoContext`, `WAWebNavigationBar`, `WAWebNewBroadcastHeaderButton`, `WAWebNewChatFlow`, `WAWebNewSubgroupSuggestionFlow`, `WAWebNewsletterAILabelBanner`, `WAWebNewsletterAcceptAdminInviteModal`, `WAWebNewsletterActionButtonWrapper`, `WAWebNewsletterAdminInviteMessageComponent`, `WAWebNewsletterAdminProfileAvatar`, `WAWebNewsletterAdminProfilePicture`, `WAWebNewsletterAdminProfilePicturePlaceholder`, `WAWebNewsletterAdminProfilesBanner`, `WAWebNewsletterChannelAlertsBanner`, `WAWebNewsletterChatHeaderSubtitle`, `WAWebNewsletterChatMenuDropdown`, `WAWebNewsletterChatsMigrationChatListBanner`, `WAWebNewsletterContactsReactionList`, `WAWebNewsletterConversationPanelHeader`, `WAWebNewsletterCreatedMessagePreview`, `WAWebNewsletterDSAModals`, `WAWebNewsletterDSAReportsDrawer`, `WAWebNewsletterDSAReportsFlow`, `WAWebNewsletterDSAReportsRow`, `WAWebNewsletterDeleteDrawer`, `WAWebNewsletterDeleteModal`, `WAWebNewsletterDrawerBodyParagraph`, `WAWebNewsletterErrorPopups`, `WAWebNewsletterFollowerInviteMessageComponent`, `WAWebNewsletterImageWithAction`, `WAWebNewsletterInfoPhoto`, `WAWebNewsletterLearnMoreModal`, `WAWebNewsletterMessageAdminContextCard`, `WAWebNewsletterModalsUtils`, `WAWebNewsletterName`, `WAWebNewsletterNotAvailableModal`, `WAWebNewsletterPinnedMessagesBanner`, `WAWebNewsletterReactionDetailsPane`, `WAWebNewsletterReactionsBubbleContainer`, `WAWebNewsletterRevokeInvitePopup`, `WAWebNewsletterSubscribeButton`, `WAWebNewsletterSubscriberList`, `WAWebNewsletterSuspendedConversationPanelBody`, `WAWebNewsletterSuspendedMessageBar`, `WAWebNewsletterSuspendedMessagePreview`, `WAWebNewsletterWamoSubMessageTypeContextMenu`, `WAWebNewsletterWamoSubMessageTypeContextMenuItem`, `WAWebNewsletterWamoSubMessageTypePopup`, `WAWebNewslettersNavBarItem`, `WAWebNuxCtwaSuggestionBanner`, `WAWebNuxOrderExpansion`, `WAWebOpenBotGroupOpenAddedModal`, `WAWebOpenChatFlow`, `WAWebOpenChatWithStartChatContext`, `WAWebOpenCoexSystemMessageModal`, `WAWebOpenGroupAgentProfile`, `WAWebOrderExpansionNotSupportedPopup`, `WAWebOrdersChatlistHeaderDropdownItem`, `WAWebOrgForwardSectionHeader`, `WAWebOrgIcon`, `WAWebOrgMemberOfText`, `WAWebOrgMemberSearchErrorRow`, `WAWebOrgMemberSearchLoadingRow`, `WAWebOrgMemberTextStatus`, `WAWebOrgNetworkHomeAvatar`, `WAWebOrgNetworkHomeMeTabCard`, `WAWebPaidPartnershipLabelModal`, `WAWebPanelsMenuContainer`, `WAWebPaymentAmount`, `WAWebPaymentAmountDisplay`, `WAWebPaymentBackground`, `WAWebPaymentBoletoLogoIcon`, `WAWebPaymentDetailsPixCodeBubbleHeader`, `WAWebPaymentIcon`, `WAWebPaymentInfo`, `WAWebPaymentLinkComponents`, `WAWebPaymentLinkOrderDetailsHeader`, `WAWebPaymentLinkPreview`, `WAWebPaymentLinkTrustSignalFooter`, `WAWebPaymentMessage`, `WAWebPaymentMessageInvite`, `WAWebPaymentMessagePlaceholder`, `WAWebPaymentNoteMessage`, `WAWebPaymentPayWithRow`, `WAWebPaymentReminderHeader`, `WAWebPaymentReminderHeaderVisual`, `WAWebPaymentRequestBubbleNote`, `WAWebPaymentRequestHeader`, `WAWebPaymentRequestIcon`, `WAWebPaymentSendIcon`, `WAWebPaymentStatus`, `WAWebPaymentType`, `WAWebPaymentVisaLogoIcon`, `WAWebPhoneNumberCaptureFields`, `WAWebPhoneNumberConfirmationModal`, `WAWebPhoneNumberWrapperMutatorComponent`, `WAWebPhotoCaptureCameraPermissionDialogLoader`, `WAWebPinChatAuraUpsellModal`, `WAWebPipCtwaSourceButton`, `WAWebPipManager`, `WAWebPipYoutubeVideoPlayer`, `WAWebPipYoutubeVideoTag`, `WAWebPixLogoIcon`, `WAWebPixSendFlow`, `WAWebPopoverContext`, `WAWebPortalThemeWrapper`, `WAWebPowerAdminHubNavBarItem`, `WAWebProductCatalogCatalogDrawerMenu`, `WAWebProductCatalogCatalogDrawerSection`, `WAWebProductCatalogCatalogLinkDrawer`, `WAWebProductCatalogDetailDrawerMenu`, `WAWebProductCatalogFetchStateTopBar`, `WAWebProductCatalogLinkIcon`, `WAWebProductCatalogLinkText`, `WAWebProductCatalogList`, `WAWebProductCatalogListItem`, `WAWebProductCatalogProductDetailsDrawer`, `WAWebProductCatalogProductDetailsInfo`, `WAWebProductCatalogProductLinkDrawer`, `WAWebProductCatalogProductListDrawer`, `WAWebProductCatalogProductListDrawerHeader`, `WAWebProductCatalogProductMoreInformationDrawer`, `WAWebProductCatalogProductPriceInfoText`, `WAWebProductCatalogProductTile`, `WAWebProductCatalogReportProductChoicePopup`, `WAWebProductCatalogReportProductReasonPopup`, `WAWebProductCatalogSelectableProductItem`, `WAWebProductCollectionCatalogViewDrawer`, `WAWebProductCollectionCollectionContentDrawer`, `WAWebProductCollectionCollectionListItem`, `WAWebProductCollectionCollectionsRejectTranslations`, `WAWebProductCollectionsList`, `WAWebProductDetailsInfoVariants`, `WAWebPttMicrophonePermissionDialogLoader`, `WAWebQRCode`, `WAWebQrCodeWaLogo`, `WAWebQrCodeWithWaLogo`, `WAWebQrRegistrationLink`, `WAWebQrRegistrationScreen`, `WAWebQuotaUpsellBubble`, `WAWebQuotedMsgWrapper`, `WAWebReactionPillsContainer`, `WAWebReactionsBubbleContainer`, `WAWebReactionsBubbleWrapper`, `WAWebReactionsListeners`, `WAWebRegister`, `WAWebRenderEventCreationPreviewIcon`, `WAWebRenderQuarantinedPreviewIcon`, `WAWebRenderSharableEventInvitePreviewIcon`, `WAWebReportNewsletterPopup`, `WAWebReportNewsletterPostPopup`, `WAWebRichResponseContentItemsCarouselFragment`, `WAWebRichResponseFragment`, `WAWebRichResponseMessage`, `WAWebRichResponseTableFragment`, `WAWebRichResponseTableFragmentText`, `WAWebRichResponseTextFragment`, `WAWebRichResponseUnknownFragment`, `WAWebRightClickReactionBarContainer`, `WAWebRootNewGroupFlow`, `WAWebSMBDataSharingDrawer`, `WAWebSMBListsIntroPopup`, `WAWebSagaMessageMarker`, `WAWebSagaModal`, `WAWebSagaV1Modal`, `WAWebScreenshotUpload`, `WAWebSearchHighlightTermsContext`, `WAWebSendOrRequestPaymentMessage`, `WAWebSendReactionsTrayContainer`, `WAWebSendReactionsTrayNewsletterContainer`, `WAWebShapeContainer`, `WAWebSharableEventInviteBubbleBody`, `WAWebSharableEventInviteMessageComponent`, `WAWebSharableEventInviteRsvpPill`, `WAWebShortcakeCodeMatching`, `WAWebShortcakePasskeyPrompt`, `WAWebShortcakePasskeyScreen`, `WAWebShortcakeWaitingForPhone`, `WAWebSimplifiedPaymentHeader`, `WAWebSplitMessageLegacyHoverListeners`, `WAWebSplitMessageMenuContent`, `WAWebSplitMessageWrapper`, `WAWebStatusDrawerFlow`, `WAWebStatusProfilePhotoRingWrapper`, `WAWebStickerPackDetailsFlow`, `WAWebStopSyncContactToAddressbookPopup`, `WAWebSuggestionsPanelContainer`, `WAWebSuspiciousConsumerCard`, `WAWebTeeBotGroupTeeAddedModal`, `WAWebTeeChatNotAvailableOnWebBanner`, `WAWebTeeLockBadge`, `WAWebTeeLockNameRow`, `WAWebTenorIcon`, `WAWebTextGroupMentionWrapperMutatorComponent`, `WAWebTextMentionWrapperMutatorComponent`, `WAWebUnifiedResponseCitationRenderers`, `WAWebUnifiedResponseMediaRenderers`, `WAWebUnifiedResponseNodeRenderers`, `WAWebUprMessage`, `WAWebUprPaymentBubble`, `WAWebUseBusinessProfile`, `WAWebUsernameContactField`, `WAWebUsernamePhoneNumberMismatchModal`, `WAWebUsernameRevocationBanner`, `WAWebVideoLinkPreviewContainer`, `WAWebVideoPortalingRoot`, `WAWebWaBrandArrowRightIconWrapper`, `WAWebWaComSignupSmsPhoneNumberInput`, `WAWebWaComSignupSmsRegistrationConfirmation`, `WAWebWindowSizeProvider`, `WAWebWrapperEphemeralInfoButton`, `WAWebWrapperGroupProfilePicture`, `WAWebWrapperListeners`, `WAWebWrapperQuickActionButton`, `WAWebWrapperReactionsQuickActionButton`, `WAWebWrapperSystemBubble`, `WAWebWrapperTailIcon`, `WAWebYoutube`, `WAWebYoutubeVideoPlayerRenderer`, `WDSDialogManager`, `WDSSurfaceProvider`, `WDSTextContainer`, `WDSToastProvider`
