# Coverage audit: calls, communities, settings

Every `*.react` module in the capture whose name mentions calls, VoIP, communities, settings, privacy or notifications (187 modules, excluding icons, illustrations, message bubbles and lazy `*Loadable` bodies, which are not in the capture).

| Status | Count |
|---|---|
| Ported (module cited in kit source) | 57 |
| Equivalent in kit (implemented, not cited by name) | 38 |
| Not ported (visible UI) | 56 |
| Out of scope (listeners, managers, portals, Business/Newsletter/AI agents) | 36 |

## Not ported

- [ ] `WAWebAutoDownloadSettings`
- [ ] `WAWebBroadcastNotification`
- [ ] `WAWebCagPhoneNumberPrivacyNux`
- [ ] `WAWebCallLinkPreviewThumbnail`
- [ ] `WAWebCallLogDataUsageText`
- [ ] `WAWebCallLogEntryChatImage`
- [ ] `WAWebCallLogIcceBubble`
- [ ] `WAWebCallLogJoinOngoingCell`
- [ ] `WAWebCallingNotificationsDropdown`
- [ ] `WAWebCallingNotificationsSection`
- [ ] `WAWebCallsNotificationsDrawer`
- [ ] `WAWebChangeNumberNotificationBanner`
- [ ] `WAWebCommunityAnnouncementsMsgBar`
- [ ] `WAWebCommunityLinkingFailedModal`
- [ ] `WAWebCommunitySpeakerIcon`
- [ ] `WAWebCommunitySubgroupSuggestion`
- [ ] `WAWebCommunitySubgroupSuggestionsDrawer`
- [ ] `WAWebCommunitySubgroupSuggestionsModals`
- [ ] `WAWebCommunitySubgroupSuggestionsModalsSubgroupSuggestionsApproveLimit`
- [ ] `WAWebCommunitySubgroupSwitcher`
- [ ] `WAWebCommunitySubjectChangePopups`
- [ ] `WAWebCommunitySuspendedMessagePreview`
- [ ] `WAWebCommunityTabbedInfoDrawer`
- [ ] `WAWebDialerUnknownContactWithCallButtons`
- [ ] `WAWebGroupAddPrivacyTipBanner`
- [ ] `WAWebGroupCallDropdownWithTrigger`
- [ ] `WAWebGroupCallParticipantSelector`
- [ ] `WAWebGroupNotificationContextCard`
- [ ] `WAWebGroupNotificationContextCardActions`
- [ ] `WAWebGroupSettingsConfirmationContent`
- [ ] `WAWebHistorySyncSettingItem`
- [ ] `WAWebLimitSharingSettingRow`
- [ ] `WAWebMediaAutoDownloadQualitySettings`
- [ ] `WAWebNewGroupPermissionsSettings`
- [ ] `WAWebNotificationBanners`
- [ ] `WAWebNotificationsM1Butterbar`
- [ ] `WAWebOfflineCallNotificationsToggle`
- [ ] `WAWebOneOnOneIcceCallBubble`
- [ ] `WAWebPhoneNumberPrivacyNux`
- [ ] `WAWebPrivacyModeBlurPresetDrawer`
- [ ] `WAWebPrivacyModeCustomizePanel`
- [ ] `WAWebPrivacyNarrativeE2EMessage`
- [ ] `WAWebPrivacyNarrativeE2ESummary`
- [ ] `WAWebPrivacyTipBanner`
- [ ] `WAWebSettingsCheckList`
- [ ] `WAWebSettingsListGrid`
- [ ] `WAWebSettingsPopup`
- [ ] `WAWebSettingsPopupSteps`
- [ ] `WAWebSettingsStepIcon`
- [ ] `WAWebStatusUpdatesNotificationsDrawer`
- [ ] `WAWebSuspendedCommunityMsgBar`
- [ ] `WAWebVoipCallLinkLoadingPreview`
- [ ] `WAWebVoipCallTransferJoinHereButton`
- [ ] `WAWebVoipCallingNavNux`
- [ ] `WAWebVoipCameraAutoOffModal`
- [ ] `WAWebVoipCameraPermissionDeniedGuide`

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
