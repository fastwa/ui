# Coverage audit: calls, communities, settings

Every `*.react` module in the capture whose name mentions calls, VoIP, communities, settings, privacy or notifications (187 modules, excluding icons, illustrations, message bubbles and lazy `*Loadable` bodies, which are not in the capture).

| Status | Count |
|---|---|
| Ported (module cited in kit source) | 112 |
| Equivalent in kit (implemented, not cited by name) | 38 |
| Not ported (visible UI) | 0 |
| Out of scope (listeners, managers, portals, Business/Newsletter/AI agents) | 37 |

## Not ported

None. Bodies that load on demand (`*Loadable`: the dial pad, the schedule-call form, the chat-list call buttons) were not in the capture and were rebuilt from WDS components; their wrappers are ported.

## Equivalent in kit

- `WAWebAccountSettingsDrawer`: settings-app › Account
- `WAWebCallDropdownMenuItems`: calls-app row context menu
- `WAWebCallLogIncomingCell`: call › CallLogItem
- `WAWebCallLogTitle`: call › CallLogItem
- `WAWebCallsTabCallCell`: call › CallLogItem
- `WAWebChatSetting`: settings-app › Chats toggles
- `WAWebChatsSettingsDrawer`: settings-app › Chats
- `WAWebCommunityAnnouncementsSection`: communities-app Announcements row
- `WAWebCommunityCells`: communities-app sidebar rows
- `WAWebCommunityGeneralChatImage`: communities-app group avatars
- `WAWebCommunityInfoSection`: communities-app home
- `WAWebCommunitySubgroupImage`: communities-app group avatars
- `WAWebCommunityTabDrawer`: communities-app sidebar
- `WAWebCommunityTabHeader`: communities-app header
- `WAWebContactCallButtons`: call › CallInfo buttons
- `WAWebEphemeralSettingRow`: settings-app › Default message timer
- `WAWebIntroPanelStartCallEmptyState`: call › CallsEmptyState
- `WAWebMeTabSettingsSearchResults`: settings-app search
- `WAWebNotificationsDrawer`: settings-app › Notifications
- `WAWebPrivacySettingsDrawer`: settings-app › Privacy
- `WAWebPrivacySettingsLastSeenOnlineDrawer`: settings-app › Last seen
- `WAWebPrivacySettingsStatusPostDrawer`: settings-app › Status privacy
- `WAWebSettingsDrawer`: settings-app root
- `WAWebStatusPrivacySettingOptionsDrawer`: settings-app › Status privacy
- `WAWebViewCommunityMembersModal`: communities-app members section
- `WAWebVoipCallLinksPopupTypeDropDown`: calls-app call link dialog
- `WAWebVoipCallsTabClearCallLogMenuItem`: calls-app header menu
- `WAWebVoipCallsTabDeleteSelectedCallsDialog`: calls-app delete dialog
- `WAWebVoipCallsTabDrawerNewCall`: calls-app New call panel
- `WAWebVoipCallsTabDrawerUpcomingEvents`: calls-app Upcoming
- `WAWebVoipCallsTabEmptyState`: call › CallsEmptyState
- `WAWebVoipCallsTabEmptyStateActions`: call › CallsEmptyTile
- `WAWebVoipCallsTabEmptyStateButtons`: call › CallsEmptyTile
- `WAWebVoipCallsTabHeader`: calls-app header
- `WAWebVoipConnectingStatus`: calls-app Calling… state
- `WAWebVoipIncomingLoadingPreview`: call › IncomingCall
- `WAWebWindowsNotificationTone`: settings-app tone dialogs
- `WAWebWindowsNotificationToneDropdown`: settings-app tone dialogs

## Ported

- `WAWebVoipCameraPermissionDeniedGuide`
- `WAWebVoipCameraAutoOffModal`
- `WAWebVoipCallingNavNux`
- `WAWebVoipCallTransferJoinHereButton`
- `WAWebVoipCallLinkLoadingPreview`
- `WAWebSettingsCheckList`
- `WAWebPrivacyModeCustomizePanel`
- `WAWebPrivacyModeBlurPresetDrawer`
- `WAWebPhoneNumberPrivacyNux`
- `WAWebOneOnOneIcceCallBubble`
- `WAWebGroupCallParticipantSelector`
- `WAWebGroupCallDropdownWithTrigger`
- `WAWebDialerUnknownContactWithCallButtons`
- `WAWebCommunitySubjectChangePopups`
- `WAWebCommunitySubgroupSuggestionsModalsSubgroupSuggestionsApproveLimit`
- `WAWebCallLogJoinOngoingCell`
- `WAWebCallLogIcceBubble`
- `WAWebCallLogEntryChatImage`
- `WAWebCallLogDataUsageText`
- `WAWebCallLinkPreviewThumbnail`
- `WAWebSuspendedCommunityMsgBar`
- `WAWebCommunityTabbedInfoDrawer`
- `WAWebCommunitySuspendedMessagePreview`
- `WAWebCommunitySubgroupSwitcher`
- `WAWebCommunitySubgroupSuggestionsModals`
- `WAWebCommunitySubgroupSuggestionsDrawer`
- `WAWebCommunitySubgroupSuggestion`
- `WAWebCommunitySpeakerIcon`
- `WAWebCommunityLinkingFailedModal`
- `WAWebCommunityAnnouncementsMsgBar`
- `WAWebSettingsStepIcon`
- `WAWebSettingsPopupSteps`
- `WAWebSettingsPopup`
- `WAWebSettingsListGrid`
- `WAWebPrivacyTipBanner`
- `WAWebPrivacyNarrativeE2ESummary`
- `WAWebPrivacyNarrativeE2EMessage`
- `WAWebNewGroupPermissionsSettings`
- `WAWebMediaAutoDownloadQualitySettings`
- `WAWebLimitSharingSettingRow`
- `WAWebHistorySyncSettingItem`
- `WAWebGroupSettingsConfirmationContent`
- `WAWebGroupAddPrivacyTipBanner`
- `WAWebChangeNumberNotificationBanner`
- `WAWebCagPhoneNumberPrivacyNux`
- `WAWebAutoDownloadSettings`
- `WAWebStatusUpdatesNotificationsDrawer`
- `WAWebOfflineCallNotificationsToggle`
- `WAWebNotificationsM1Butterbar`
- `WAWebNotificationBanners`
- `WAWebGroupNotificationContextCardActions`
- `WAWebGroupNotificationContextCard`
- `WAWebCallsNotificationsDrawer`
- `WAWebCallingNotificationsSection`
- `WAWebCallingNotificationsDropdown`
- `WAWebChatlistOngoingGroupCallJoin`
- `WAWebChatlistOngoingCallLogPreviewText`
- `WAWebChatlistMissedCallCallback`
- `WAWebChatlistIncomingCallAccept`
- `WAWebChatlistCallingActivationBanner`
- `WAWebCallLogEntryCell`
- `WAWebCallLogEntryDetails`
- `WAWebCallLogIcon`
- `WAWebCallLogParticipantsList`
- `WAWebCallScreeningIntroDialog`
- `WAWebCallTimer`
- `WAWebCommunityAddGroupConfirmationPopup`
- `WAWebCommunityAdminSelfDemotePopup`
- `WAWebCommunityHomeActionsSection`
- `WAWebCommunityHomeDescriptionSection`
- `WAWebCommunityHomeJoinedSubgroups`
- `WAWebCommunityHomeTopCard`
- `WAWebCommunityHomeUnjoinedSubgroups`
- `WAWebCommunityInfoMembersSection`
- `WAWebCommunityLeaveErrorModals`
- `WAWebCommunityPopupNux`
- `WAWebCommunityPromoteDemotePopups`
- `WAWebCommunitySettingsDrawer`
- `WAWebCommunitySubgroupsLimitReachedPopup`
- `WAWebDeleteCommunityAndSubgroupsPopup`
- `WAWebDirectMessagesNotificationsDrawer`
- `WAWebDoNotDisturbSettings`
- `WAWebEmptyCommunityTabNux`
- `WAWebGranularNotificationsDrawer`
- `WAWebGroupMessagesNotificationsDrawer`
- `WAWebLeaveCommunityAnnouncementGroupPopup`
- `WAWebLeaveCommunityModal`
- `WAWebLeaveCommunityModalV2`
- `WAWebMediaUploadQualitySettings`
- `WAWebMultiParticipantCallImage`
- `WAWebNewCommunityInfoDrawer`
- `WAWebNewCommunityNux`
- `WAWebNotReceivingNotificationsBanner`
- `WAWebPrivacySettingsCallsDrawer`
- `WAWebPrivacyVisibilityEditDrawer`
- `WAWebPrivacyVisibilityOption`
- `WAWebRemoveFromCommunityConfirmationPopup`
- `WAWebVoipCallsTabAwarenessPromo`
- `WAWebVoipCallsTabClearCallLogDialog`
- `WAWebVoipCallsTabDrawer`
- `WAWebVoipCallsTabDrawerFavorites`
- `WAWebVoipCallsTabNewCallActions`
- `WAWebVoipCallsTabNotificationsOffBanner`
- `WAWebVoipCallsTabPermissionsOffBanner`
- `WAWebVoipCallsTabRefreshedEmptyState`
- `WAWebVoipCallsTabScheduleCallModal`
- `WAWebVoipCallsTabSelectCallsBar`
- `WAWebVoipCompactCallingPanel`
- `WAWebVoipCreateCallLinksPopup`
- `WAWebVoipOutgoingLoadingPreview`
- `WAWebVoipPopoutOpeningPlaceholder`
- `WAWebVoipScreenShareUpdateAppModal`

## Out of scope

- `WAWebBroadcastNotification` (Business only)
- `WAWebAcp2SettingRow`
- `WAWebAcp2SettingRowView`
- `WAWebAgentsSettingsDrawer`
- `WAWebBizAGMCallCta`
- `WAWebBizAGMSignupPrivacyPolicyPopup`
- `WAWebCallsNavBarItem`
- `WAWebCoexCallingConsumerFirstTimeModal`
- `WAWebCoexCallingSMBFirstTimeModal`
- `WAWebCommunitiesNavBarItem`
- `WAWebCommunityFlow`
- `WAWebCommunityHomeWrapper`
- `WAWebCommunityMembersFlow`
- `WAWebCommunityNavigation`
- `WAWebDesktopUpsellCallingMissedCall`
- `WAWebDesktopUpsellCallingPopover`
- `WAWebDesktopUpsellCallingUnavailablePopover`
- `WAWebFloatingVoipRenderer`
- `WAWebGdprRequestAccountInfoSettingsDrawer`
- `WAWebNewsletterNotificationSettingsBanner`
- `WAWebNewsletterPhoneNumberPrivacyNux`
- `WAWebNewsletterPrivacyMsgBar`
- `WAWebNewsletterPrivacyRow`
- `WAWebNewsletterPublicChannelPrivacyNux`
- `WAWebNotificationManager`
- `WAWebOrgPrivacySection`
- `WAWebPrivacyScreenUpsellBanner`
- `WAWebSettingsFlow`
- `WAWebSettingsNavBarItem`
- `WAWebSettingsSyncListener`
- `WAWebVoipCallsTabDrawerFlow`
- `WAWebVoipDarkThemeRoot`
- `WAWebVoipDeviceAllowedWatcher`
- `WAWebVoipDevicePermissionDialogLoader`
- `WAWebVoipPopoutModalManagerWrapper`
- `WAWebVoipUiDocPipPortalContainer`
- `WAWebVoipUiPopoutWindowPortalContainer`
