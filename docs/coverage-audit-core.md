# Coverage audit: conversation core

Every `*.react` module in the capture outside calls, communities and settings (see [coverage-audit.md](coverage-audit.md)), excluding icons, illustrations and lazy `*Loadable` bodies: 1,658 modules.

| Status | Count |
|---|---|
| Ported (module cited in kit source) | 51 |
| Equivalent in kit (reviewed one by one) | 20 |
| Area covered by a kit component (matched by name; **not verified module by module**) | 477 |
| Not ported | 0 |
| Mapped to an area but with source strings missing from the kit | 300 |
| No own UI: primitives, layout, icons, hooks, handlers, infra | 226 |
| Out of scope: Business, payments, Channels, AI, login/pairing, third-party logos | 584 |

The "area covered" row is a keyword match from module name to the kit file that renders that area (for example every `*Emoji*` module to `emoji-picker.tsx`). It says where a module would live, not that its every state is reproduced.

## Not ported

None.

## Strings missing from the kit

Modules whose visible copy (fbt strings in the capture) is not found anywhere in the kit source: the state they render is not ported yet.

- [ ] `WAWebAccountTakeOverBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "For additional security, your contacts will be fully restored later." / "Some contacts that are used for your privacy settings aren't fully restored."
- [ ] `WAWebAddFavoriteButton` (primitives (button/badge/checkbox/...)): "Add favorite"
- [ ] `WAWebAddReactionPill` (reaction-picker.tsx): "Add reaction"
- [ ] `WAWebAddToFavoritesModal` (dialog.tsx): "Add as many people or groups as you want. Only you can see who's included on your lists."
- [ ] `WAWebAddToListModal` (dialog.tsx): "Edit list items"
- [ ] `WAWebAfterReadDurationPopup` (dialog.tsx): "After reading" / "New messages will disappear for each member of the chat after they've read them. Unread messages will disappear in 24 hours."
- [ ] `WAWebAfterReadNux` (system-message.tsx / alert-banner.tsx / toast.tsx): "After reading timer" / "Messages in this chat will disappear after they're read." / "People may find other ways to save messages." / "Unread messages will disappear after 24 hours."
- [ ] `WAWebAnnouncementsOnlyMsgBar` (composer.tsx): "Message admin"
- [ ] `WAWebArchiveMenuItem` (context-menu.tsx / dropdown-menu.tsx): "Archive channel" / "Unarchive channel" / "Unarchive chat"
- [ ] `WAWebAttachMediaViewOnce` (attach-menu.tsx): "Photo set to view once" / "Turn off view once" / "Turn on view once" / "Video set to view once"
- [ ] `WAWebAttachMediaViewOnceNux` (attach-menu.tsx): "For added privacy, the recipient can't share, forward, copy, save, or take a screenshot of it." / "View once messages give you more privacy" / "When you send a photo, video or voice message, it disappears from the chat after it is opened."
- [ ] `WAWebAttachMenuPopupItemQuickReplies` (attach-menu.tsx): "Quick replies"
- [ ] `WAWebAttachMenuPopupItemQuiz` (attach-menu.tsx): "Quiz"
- [ ] `WAWebAvatarSpinner` (avatar.tsx): "Loading photo"
- [ ] `WAWebBlockContactDialogV2` (contact-picker.tsx): "Report to WhatsApp" / "This person won't be able to message or call you. They won't know you blocked or reported them."
- [ ] `WAWebBlockContactPopup` (contact-picker.tsx): "Report to WhatsApp" / "This person won't be able to message or call you. They won't know you blocked or reported them."
- [ ] `WAWebBookingConfirmationHeaderVisual` (dialog.tsx): "Phone call"
- [ ] `WAWebBrigadingButterBar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Block messages from unknown accounts." / "Message blocking turned off" / "Messages from unknown accounts are being blocked." / "Messages from unknown accounts aren't being blocked anymore."
- [ ] `WAWebCAPIGroupAboutModal` (contact-picker.tsx): "About your messages with this group" / "WhatsApp secures your messages with the business and other members in this group." / "You are always in control of the conversation. You can leave this group or block a business at any time."
- [ ] `WAWebCagEventsAwarenessBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "Create events in announcement groups."
- [ ] `WAWebChatArchivedEntryPoint` (chat-list.tsx): "@ message"
- [ ] `WAWebChatButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Background sync on"
- [ ] `WAWebChatCellV2` (chat-list.tsx): "Open chat context menu"
- [ ] `WAWebChatContact` (contact-picker.tsx): "Group admin" / "Inactive" / "Invited" / "Your account is restricted"
- [ ] `WAWebChatContextMenuItemBlock` (context-menu.tsx / dropdown-menu.tsx): "Unblock"
- [ ] `WAWebChatContextMenuItemPin` (context-menu.tsx / dropdown-menu.tsx): "Some of your pinned channels can't be seen on this device. To pin a different channel, unpin all channels first." / "Some of your pinned chats can't be seen on this device. To pin a different chat, unpin all chats first." / "Unpin all"
- [ ] `WAWebChatContextMenuItemUnlock` (context-menu.tsx / dropdown-menu.tsx): "Unlock chat"
- [ ] `WAWebChatGroupSafetyCheckedMessagePreview` (message-bubble.tsx): "Added by non-contact"
- [ ] `WAWebChatGroupSuspendedMessagePreview` (message-bubble.tsx): "This group is no longer available"
- [ ] `WAWebChatHeaderTextStatusBubble` (status.tsx): "Quote text status"
- [ ] `WAWebChatInfoDescriptionSection` (side-panel.tsx): "group description"
- [ ] `WAWebChatInfoPhoneNumberVisibilityIndicator` (side-panel.tsx): "Phone number privacy" / "This chat has added privacy for your phone number. Click to learn more." / "Your phone number is visible in this chat. Click to learn more." / "Your phone number may be visible in this chat. Learn more"
- [ ] `WAWebChatLastMsg` (chat-list.tsx): "Going to" / "Maybe going to" / "Not going to" / "Someone voted in:"
- [ ] `WAWebChatListFilterListsDropdown` (context-menu.tsx / dropdown-menu.tsx): "Manage lists" / "More lists" / "New list"
- [ ] `WAWebChatListFilters` (chat-list.tsx): "Assigned to you" / "Chat filters" / "Favourites"
- [ ] `WAWebChatListFiltersDynamic` (chat-list.tsx): "Assigned to you" / "Chat filters" / "Favourites"
- [ ] `WAWebChatListFiltersNewListButton` (chat-list.tsx): "New list"
- [ ] `WAWebChatListSearch` (chat-search.tsx / search-input.tsx): "Ask Meta AI" / "Ask Meta AI or Search" / "Assigned to you" / "Chat filters menu"
- [ ] `WAWebChatLockArchivePopup` (dialog.tsx): "This chat will be unarchived and moved to Locked chats."
- [ ] `WAWebChatLockSetupCodeModal` (dialog.tsx): "Set up your secret code" / "Settings > Secret code"
- [ ] `WAWebChatlistFunctional` (chat-list.tsx): "Search results."
- [ ] `WAWebChatlistItem` (chat-list.tsx): "Assigned to you" / "Filtered by unread" / "Groups in common" / "Kept messages"
- [ ] `WAWebChatlistPanelFunctionalLegacy` (chat-list.tsx): "Searching for organization members"
- [ ] `WAWebChatlistResizeHandle` (chat-list.tsx): "Resize the chat list panel"
- [ ] `WAWebChatstateInfo` (chat-header.tsx / typing-indicator.tsx): "Loading…"
- [ ] `WAWebCheckmarkInfoModal` (dialog.tsx): "Learn more about verified accounts" / "WhatsApp's parent company Meta has verified this account based on their activity and information or documents they provide."
- [ ] `WAWebClearChatPopup` (dialog.tsx): "Clear chat" / "Clear this chat?" / "Keep starred messages" / "This chat will be empty but will remain in your chat list."
- [ ] `WAWebClearSelectedChatsDropdownItem` (context-menu.tsx / dropdown-menu.tsx): "Clear selected chats"
- [ ] `WAWebComposeBox` (composer.tsx): "Couldn't add item" / "This action is not supported."
- [ ] `WAWebComposeBoxPanelsMenu` (context-menu.tsx / dropdown-menu.tsx): "Close panel" / "Open emojis panel, message compose" / "Open sticker panel"
- [ ] `WAWebConfirmLogoutDialogV2` (dialog.tsx): "Lock app" / "Some of your messages are still sending."
- [ ] `WAWebConfirmLogoutModal` (dialog.tsx): "Lock app" / "Some of your messages are still sending."
- [ ] `WAWebContactEditAddInfoButtons` (contact-picker.tsx): "Add phone number" / "Add username"
- [ ] `WAWebContactEditDrawer` (side-panel.tsx): "Contact deleted" / "Contact updated" / "Couldn't delete contact. Try again later." / "Delete contact"
- [ ] `WAWebContactEditDrawerLayoutV2` (side-panel.tsx): "Remove phone number"
- [ ] `WAWebContactInfoCard` (side-panel.tsx): "Meta Verified" / "No common groups" / "Profile picture. Click to view contact info" / "Safety tools"
- [ ] `WAWebContactInfoLinkedSocialAccounts` (message-attachments.tsx (link preview)): "Facebook" / "Facebook and Instagram usernames can only be edited from the app on your phone." / "Instagram"
- [ ] `WAWebContactMenuDropdown` (context-menu.tsx / dropdown-menu.tsx): "AI replies" / "Add to favourites" / "Assign chat" / "Business details"
- [ ] `WAWebContactPhoneNumberFields` (contact-picker.tsx): "Enter a valid phone number for the selected country." / "Invite to WhatsApp" / "This contact is already your customer." / "This phone number is already in your contacts."
- [ ] `WAWebContactViewer` (contact-picker.tsx): "View contact"
- [ ] `WAWebContactsModal` (contact-picker.tsx): "Contacts on WhatsApp" / "No contacts found" / "Search contacts" / "You can only search for your first 5000 followers."
- [ ] `WAWebConversationLoadMoreMessages` (message-bubble.tsx): "Load earlier messages…" / "Load recent messages…" / "Loading messages…"
- [ ] `WAWebConversationMsgs` (message-bubble.tsx): "Couldn't find message"
- [ ] `WAWebConversationPreview` (message-bubble.tsx): "Only you see your chat themes" / "Selecting a theme replaces your default chat theme" / "This is what your chats will look like with this theme" / "Try out themes! Select one to preview and apply it 🎨✨"
- [ ] `WAWebConversationSpam` (message-bubble.tsx): "History may not always be accurate or complete." / "The sender won't see if you read their messages until you reply or add them as a contact." / "This business account isn't in your contact list." / "This business won't see if you read their messages until you reply or add them as a contact."
- [ ] `WAWebCopyLinkButton` (message-attachments.tsx (link preview)): "Copy link"
- [ ] `WAWebCopyLinkToast` (message-attachments.tsx (link preview)): "Couldn't copy to clipboard. Copy using mouse or keyboard." / "Link copied to clipboard."
- [ ] `WAWebCountrySelect` (contact-picker.tsx): "Select country"
- [ ] `WAWebCountrySelectField` (contact-picker.tsx): "Country"
- [ ] `WAWebCreateOrEditListDrawer` (side-panel.tsx): "Add people or groups" / "Couldn't update lead stage. Try again." / "Create list" / "Create new list"
- [ ] `WAWebDefaultEphemeralityDrawer` (side-panel.tsx): "Couldn't change disappearing messages duration" / "When turned on, all new individual chats will start with disappearing messages set to the duration you select. This setting will not affect your existing chats." / "You can't change this setting because you're not connected to the internet. Check your internet and try again." / "by selecting them"
- [ ] `WAWebDeleteChatDialogV2` (dialog.tsx): "By exiting this group you will also exit and lose access to the community." / "Delete audience?" / "Delete group" / "Delete this chat?"
- [ ] `WAWebDeleteContactPopup` (contact-picker.tsx): "Cancel, keep contact" / "Delete contact?" / "This contact and customer information will be deleted from WhatsApp and your phone." / "This contact and customer information will be deleted from WhatsApp."
- [ ] `WAWebDeleteMenuItem` (context-menu.tsx / dropdown-menu.tsx): "Delete audience" / "Delete group" / "Exit group and delete"
- [ ] `WAWebDeleteSelectedChatsDropdownItem` (context-menu.tsx / dropdown-menu.tsx): "Delete selected chats"
- [ ] `WAWebDetailImage` (message-media.tsx / message-attachments.tsx): "Profile picture, text status emoji set"
- [ ] `WAWebDrawerItem` (side-panel.tsx): "Disabled drawer item"
- [ ] `WAWebE2EInfoModal` (system-message.tsx / alert-banner.tsx / toast.tsx): "End-to-end encryption keeps personal messages that you send to yourself private. Not even WhatsApp can read or listen to them." / "Messages you send to this broadcast list are secured with end-to-end encryption, which means WhatsApp and third parties can't read them." / "Messages you send to this group are secured with end-to-end encryption, which means WhatsApp and third parties can't read them." / "We'll never ask you for your personal information."
- [ ] `WAWebE2EInfoModalV2` (system-message.tsx / alert-banner.tsx / toast.tsx): "End-to-end encryption keeps your statuses and personal messages between you and the people you choose. Not even WhatsApp can see them. This includes your:" / "Your chat is private" / "Your status and chats are private"
- [ ] `WAWebEmojiPanelContent` (emoji-picker.tsx / emoji.tsx): "Search reaction"
- [ ] `WAWebEmojiPanelContentSectionScrollList` (emoji-picker.tsx / emoji.tsx): "Recent reactions"
- [ ] `WAWebEmojiPanelMenuSectionTab` (emoji-picker.tsx / emoji.tsx): "Recent reactions"
- [ ] `WAWebEphemeralAfterReadKicNux` (system-message.tsx / alert-banner.tsx / toast.tsx): "Disappearing messages are on in this chat" / "People may find other ways to save messages." / "Unread messages will disappear after 24 hours." / "after reading"
- [ ] `WAWebEphemeralKicNux` (system-message.tsx / alert-banner.tsx / toast.tsx): "Anyone can keep or unkeep messages in the chat. Group admins can limit this." / "Disappearing messages are on in this chat" / "Get started with disappearing messages" / "New messages disappear after the selected duration, except when kept."
- [ ] `WAWebEphemeralNux` (system-message.tsx / alert-banner.tsx / toast.tsx): "Disappearing messages are turned on in this chat" / "For more privacy and storage, all new messages will disappear for everyone in this chat after the selected duration." / "Get started with disappearing messages" / "This setting does not affect your existing chats or any messages already saved to your device. Remember, people may find other ways to save messages."
- [ ] `WAWebEventsDrawerEventCell` (chat-list.tsx): "Canceled" / "Creator" / "Maybe" / "Not going"
- [ ] `WAWebEventsInChatDrawer` (side-panel.tsx): "Community events" / "Events in announcements" / "Past and canceled events" / "See all community events"
- [ ] `WAWebEventsMessageComponent` (message-bubble.tsx): "Edit event" / "Event canceled" / "Maybe" / "Not going"
- [ ] `WAWebEventsRSVPPopup` (dialog.tsx): "Maybe" / "Not going"
- [ ] `WAWebExistingGroupPermissionsContent` (contact-picker.tsx): "Edit group admins" / "Group admins" / "Send for admin review"
- [ ] `WAWebExitAndDeleteGroupDialogV2` (contact-picker.tsx): "Couldn't leave group. Please try again." / "Delete group for me" / "Deleting this group will not delete any downloaded content from your device."
- [ ] `WAWebExitAndDeleteGroupPopup` (contact-picker.tsx): "Couldn't leave group. Please try again." / "Delete group for me" / "Deleting this group will not delete any downloaded content from your device."
- [ ] `WAWebExportChatMenuItem` (context-menu.tsx / dropdown-menu.tsx): "Export chat"
- [ ] `WAWebExpressionsPanelPicker` (expression-panel.tsx): "Emojis selector" / "Emojis, GIFs, Stickers" / "Gifs selector" / "Stickers selector"
- [ ] `WAWebExternalLinkPopup` (message-attachments.tsx (link preview)): "No, cancel" / "Open this link?" / "Yes, open"
- [ ] `WAWebFailedMessageEditResendModal` (message-bubble.tsx): "Your edited message was not sent. Please try again."
- [ ] `WAWebFailedToSaveContactPopup` (contact-picker.tsx): "Couldn't save contact" / "Couldn't save contact. Try again later."
- [ ] `WAWebFeedbackNavBarItem` (nav-rail.tsx): "Send feedback"
- [ ] `WAWebGifPanelGifPreview` (gif-picker.tsx): "Preview GIF"
- [ ] `WAWebGroupAdminSelection` (contact-picker.tsx): "Edit group admins"
- [ ] `WAWebGroupCatchUpButton` (contact-picker.tsx): "Scroll to mentions"
- [ ] `WAWebGroupDescriptionBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "Group description"
- [ ] `WAWebGroupHistoryNewMemberAddDialog` (contact-picker.tsx): "Add to group" / "Not now"
- [ ] `WAWebGroupHistoryNewMemberToggleRow` (contact-picker.tsx): "Message history:" / "recent messages"
- [ ] `WAWebGroupHistorySelectModalFooter` (contact-picker.tsx): "Message history:" / "recent messages"
- [ ] `WAWebGroupHistorySendMessagesModal` (message-bubble.tsx): "All available pinned messages will be included."
- [ ] `WAWebGroupInfoCreatedBySection` (side-panel.tsx): "Created by you"
- [ ] `WAWebGroupInfoIntegritySection` (side-panel.tsx): "Delete group" / "Exit group and delete" / "Report announcements" / "Report group"
- [ ] `WAWebGroupInfoSubjectInput` (side-panel.tsx): "Group subject can't be empty" / "Unknown subject" / "group subject"
- [ ] `WAWebGroupLinkResetConfirmationModal` (message-attachments.tsx (link preview)): "People won't be able to use the current group link to join this group."
- [ ] `WAWebGroupMembershipFormJoinStep` (contact-picker.tsx): "Add your member tag" / "Admins won't see your request until you submit." / "Answer this question" / "Cancel request"
- [ ] `WAWebGroupMembershipFormPermissionsRowText` (contact-picker.tsx): "Membership questions" / "Membership questions on"
- [ ] `WAWebGroupSafetyToolsModal` (contact-picker.tsx): "Back to chat" / "Click on a message to report it. Nobody in the group will be notified." / "Go to group chat info to report the group. Nobody in the group will know if you do." / "Here’s what you can do to stay safe in group chats."
- [ ] `WAWebGroupSubtitle` (chat-header.tsx / typing-indicator.tsx): "Only admins can send messages"
- [ ] `WAWebGroupsModal` (contact-picker.tsx): "No groups found" / "Search groups"
- [ ] `WAWebGroupsV4InviteMsg` (message-bubble.tsx): "Invite expired" / "View invite" / "WhatsApp group invite"
- [ ] `WAWebGuidePopup` (dialog.tsx): "Allow access to share your screen" / "Allow camera" / "Allow camera and microphone" / "Allow microphone"
- [ ] `WAWebHarmfulFileWarningModal` (message-media.tsx / message-attachments.tsx): "Open file" / "This file may be harmful"
- [ ] `WAWebHeaderStatus` (status.tsx): "View status"
- [ ] `WAWebHelpDrawer` (side-panel.tsx): "Help and feedback" / "Technical issues, suggestions"
- [ ] `WAWebInactiveTabConflict` (primitives (button/badge/checkbox/...)): "Use here" / "WhatsApp is open in another window. Click "Use here" to use WhatsApp in this window."
- [ ] `WAWebJumpToButtons` (primitives (button/badge/checkbox/...)): "View cart"
- [ ] `WAWebKicNux` (system-message.tsx / alert-banner.tsx / toast.tsx): "Anyone can keep messages in the chat, but you have the final say if your messages are kept or not." / "If you unkeep your message, no one can keep it again." / "Keep messages you want to refer back to by selecting the bookmark icon." / "Kept messages will not disappear from the chat, and everyone can see them."
- [ ] `WAWebLabelEditInput` (primitives (button/badge/checkbox/...)): "Choose a name for your list." / "Couldn't save list" / "List created" / "List name"
- [ ] `WAWebLabelsDropdown` (context-menu.tsx / dropdown-menu.tsx): "Lead stage could not be updated" / "Manage lists" / "New list"
- [ ] `WAWebLanguageDrawer` (side-panel.tsx): "Use this setting to override the language from your phone"
- [ ] `WAWebLeaveAndReportGroupModal` (contact-picker.tsx): "Couldn't leave group. Please try again." / "Exit and delete for me" / "Exit group" / "Only admins are notified when you leave a group."
- [ ] `WAWebLeaveAndReportGroupModalV2` (contact-picker.tsx): "Couldn't leave group. Please try again." / "Exit and delete for me" / "Exit group" / "Only admins are notified when you leave a group."
- [ ] `WAWebListChatListFilterRightClickMenu` (context-menu.tsx / dropdown-menu.tsx): "Delete list" / "Manage lists"
- [ ] `WAWebLoadingScreen` (primitives (button/badge/checkbox/...)): "Don't close this window. Your messages are downloading." / "Organizing messages"
- [ ] `WAWebLocaleManualUpdateButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Language out of sync" / "The language on this device doesn't match the language on your phone" / "Update now"
- [ ] `WAWebLockedChatsDrawer` (side-panel.tsx): "No locked chats found" / "Search locked chats" / "You have no locked chats"
- [ ] `WAWebLogoutLoadingScreen` (primitives (button/badge/checkbox/...)): "Don't close this window" / "Logging out"
- [ ] `WAWebLogoutReasonBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "A database error occurred in your application. Please relink your device." / "A database error occurred on your browser. Please relink your device." / "Couldn't link device. Keep WhatsApp open on your phone when your device is linking." / "You have been logged out. To log back in, you will need to verify your phone number."
- [ ] `WAWebLongLinkPop` (message-attachments.tsx (link preview)): "Open in browser" / "Open link"
- [ ] `WAWebManagedAccountBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "This is a managed account."
- [ ] `WAWebMarkAllChatsAsReadChatlistHeaderDropdownItem` (context-menu.tsx / dropdown-menu.tsx): "Mark all chats as read?"
- [ ] `WAWebMeTabSpeechBubble` (message-bubble.tsx): "View about"
- [ ] `WAWebMediaGallery` (media-viewer.tsx): "Couldn't load older media"
- [ ] `WAWebMediaGalleryView` (media-viewer.tsx): "No media, links, docs and products"
- [ ] `WAWebMediaHubEmptyGalleryEntryPoint` (media-viewer.tsx): "Docs shared in this chat will appear here." / "Links shared in this chat will appear here." / "Media shared in this chat will appear here." / "No documents"
- [ ] `WAWebMediaHubFooterEntryPoint` (message-media.tsx / message-attachments.tsx): "View docs from all chats" / "View links from all chats" / "View media from all chats"
- [ ] `WAWebMediaMissingModal` (message-media.tsx / message-attachments.tsx): "Can't download this document because it's no longer on your phone." / "Can't download this sticker because it's no longer on your phone." / "Can't play this video because it's no longer on your phone." / "Can't play this voice message because it's no longer on your phone."
- [ ] `WAWebMediaMsgFailIcon` (message-media.tsx / message-attachments.tsx): "Couldn't forward this message because the file is no longer on your phone." / "Couldn't send this message." / "Couldn't send this voice message."
- [ ] `WAWebMediaNeedPokeModal` (message-media.tsx / message-attachments.tsx): "This video is unavailable. Please try again."
- [ ] `WAWebMediaNotReadableModal` (message-media.tsx / message-attachments.tsx): "Can't send changed file" / "This document has changed since you tried to send it. Please try again."
- [ ] `WAWebMediaStickerPack` (sticker-picker.tsx): "View sticker pack"
- [ ] `WAWebMediaUnsupportedModal` (message-media.tsx / message-attachments.tsx): "Download unsupported file?"
- [ ] `WAWebMediaVideoLinkPreview` (message-media.tsx / message-attachments.tsx): "Open link" / "Open video player" / "This video is playing in picture in picture."
- [ ] `WAWebMemberLabelComponents` (contact-picker.tsx): "Add member tag"
- [ ] `WAWebMemberLabelCreateUpdateModalPreview` (contact-picker.tsx): "(You)" / "Member tag appears here"
- [ ] `WAWebMembersRemovedAlert` (contact-picker.tsx): "All members who joined using a group link were removed by an admin." / "Manage link permissions" / "Members removed"
- [ ] `WAWebMentionAllNuxModal` (system-message.tsx / alert-banner.tsx / toast.tsx): "Mention all" / "notification settings"
- [ ] `WAWebMessageAuthor` (message-bubble.tsx): "Meta AI"
- [ ] `WAWebMessageCommunityCard` (message-bubble.tsx): "This community no longer exists"
- [ ] `WAWebMessageCommunityEmptySubgroupWelcome` (message-bubble.tsx): "It was added to the community."
- [ ] `WAWebMessageCommunityGeneralChatAutoAddDisabledNotification` (system-message.tsx / alert-banner.tsx / toast.tsx): "New community members will no longer be automatically added."
- [ ] `WAWebMessageCommunityGeneralChatWelcome` (message-bubble.tsx): "All community members can join and use this chat to message each other." / "All community members can use this chat to talk with each other." / "Any new community members will automatically be added here." / "Explore the community"
- [ ] `WAWebMessageCommunityLinkGroup` (message-attachments.tsx (link preview)): "Anyone in the community can join this group." / "Anyone in the community can request to join this group." / "As a member, you can join groups in the community and get admin announcements." / "Explore the community"
- [ ] `WAWebMessageCommunityLinkGroupTitle` (message-attachments.tsx (link preview)): "This group was added to a community" / "You added this group to a community"
- [ ] `WAWebMessageCommunitySubgroupWelcome` (message-bubble.tsx): "As a member, you can join groups in the community and get admin announcements." / "Explore the community" / "Your profile is visible to admins."
- [ ] `WAWebMessageCommunitySubgroupWelcomeTitle` (message-bubble.tsx): "You joined a group via invite in a community"
- [ ] `WAWebMessageCommunityWelcomeAdmin` (message-bubble.tsx): "Manage community" / "Send important admin updates to all your members at once."
- [ ] `WAWebMessageCommunityWelcomeAdminTitle` (message-bubble.tsx): "Welcome to your community!"
- [ ] `WAWebMessageCommunityWelcomeMember` (message-bubble.tsx): "Admins will send all members important community announcements here." / "See community info" / "You joined this community."
- [ ] `WAWebMessageCommunityWelcomeSubgroup` (message-bubble.tsx): "Admins will send all members important community announcements here." / "See community info" / "You were added because one of your groups was added to this community."
- [ ] `WAWebMessageComponent` (message-bubble.tsx): "To see it, get the latest version of WhatsApp."
- [ ] `WAWebMessageEditComposer` (composer.tsx): "Open emojis panel, message edit" / "Send edited message"
- [ ] `WAWebMessageEditModal` (message-bubble.tsx): "Edit message" / "Edit poll" / "Edit update" / "Time limit has passed"
- [ ] `WAWebMessageGif` (gif-picker.tsx): "Play GIF"
- [ ] `WAWebMessageGroupNotification` (system-message.tsx / alert-banner.tsx / toast.tsx): "Click to share group history" / "You are not an admin anymore. Only admins can change the membership questions." / "You can't view this group's invite link because you're not an admin." / "You're no longer an admin. Only admins can change this setting."
- [ ] `WAWebMessageGroupedSticker` (sticker-picker.tsx): "Copy sticker image" / "Open message options" / "Remove from Favorites" / "Reply privately"
- [ ] `WAWebMessageHistoryBundleMessage` (message-bubble.tsx): "No message history to view"
- [ ] `WAWebMessageHoverBar` (message-bubble.tsx): "Back to menu" / "Collapse reactions" / "Edit message" / "Open message options"
- [ ] `WAWebMessageLiveLocation` (message-bubble.tsx): "Live location is not available on this device. View location on your phone." / "Live location not available"
- [ ] `WAWebMessageMeta` (message-bubble.tsx): "Automated greeting" / "Kept message"
- [ ] `WAWebMessageMultiVcard` (message-bubble.tsx): "Couldn't load contact information. Please try again later."
- [ ] `WAWebMessageNotificationCallLog` (system-message.tsx / alert-banner.tsx / toast.tsx): "Answered on another device" / "Call ended" / "Click to call back" / "Couldn't connect"
- [ ] `WAWebMessagePicture` (message-bubble.tsx): "Open picture"
- [ ] `WAWebMessageQuarantined` (message-bubble.tsx): "Attachment blocked"
- [ ] `WAWebMessageText` (message-bubble.tsx): "Add to group" / "View catalog" / "View event" / "View sticker pack"
- [ ] `WAWebMessageVcard` (message-bubble.tsx): "Add to group" / "Couldn't load contact information. Please try again later." / "Download contact?" / "Save contact"
- [ ] `WAWebMessageViewOnce` (message-bubble.tsx): "Expired" / "Photo expired" / "Retry" / "Video expired"
- [ ] `WAWebMidDrawerEmptyState` (side-panel.tsx): "Bring members together in topic-based groups and easily send them admin announcements." / "Business tools" / "Discover channels" / "Entertainment, sports, news, lifestyle, people and more. Follow the channels that interest you"
- [ ] `WAWebMixedMultiSelectBar` (contact-picker.tsx): "Assign chat" / "Delete list" / "Remove from a list"
- [ ] `WAWebMsgDrawer` (side-panel.tsx): "Load earlier messages…" / "Loading messages…"
- [ ] `WAWebMsgSendFailIcon` (message-bubble.tsx): "Couldn't pin." / "Couldn't unpin." / "Something went wrong. Click to learn more." / "The poll has now ended."
- [ ] `WAWebMultiSelectAddToListMenuItem` (context-menu.tsx / dropdown-menu.tsx): "Change list"
- [ ] `WAWebMultiSelectChatList` (chat-list.tsx): "Ask me anything" / "Can't send messages that have been forwarded many times" / "Forwarded messages can only be sent to one group chat at a time." / "Message yourself"
- [ ] `WAWebMultiSelectContactList` (contact-picker.tsx): "Contacts on WhatsApp"
- [ ] `WAWebMultiSelectDdm` (contact-picker.tsx): "You can't edit group settings"
- [ ] `WAWebNameGroupModal` (contact-picker.tsx): "Name your group"
- [ ] `WAWebNativeAppDownloadButton` (primitives (button/badge/checkbox/...)): "Get the app"
- [ ] `WAWebNativeContactsNuxPopup` (system-message.tsx / alert-banner.tsx / toast.tsx): "Manage contacts from web"
- [ ] `WAWebNewChatDrawer` (side-panel.tsx): "New business broadcast" / "Search contacts"
- [ ] `WAWebNewChatMsgCappingSendFailIcon` (message-bubble.tsx): "Your message couldn't be sent because you've reached your monthly limit of new chats." / "Your message couldn't be sent because you've reached your monthly limit of new chats. Click to learn more."
- [ ] `WAWebNewSubgroupSuggestionDrawer` (side-panel.tsx): "Create group suggestion" / "Group description (optional)" / "What's this group's name?"
- [ ] `WAWebNonMemberGroupMsgBar` (composer.tsx): "You can't send messages to this group because you're no longer a member."
- [ ] `WAWebOfflineButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Computer not connected" / "Make sure your computer has an active internet connection."
- [ ] `WAWebOfflineProgressButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Messages are loading." / "Messages are still loading. You can continue to wait, or log out and relink with your phone."
- [ ] `WAWebOfflineResumeProgressToastbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Syncing chats..."
- [ ] `WAWebOutContactCell` (chat-list.tsx): "Not on WhatsApp"
- [ ] `WAWebOutContactInviteConfirmDialog` (contact-picker.tsx): "Not in your contacts" / "Send invite" / "This contact isn't on WhatsApp. We'll send an invite for you."
- [ ] `WAWebOutContactInviteFailureDialog` (contact-picker.tsx): "Copy invite link:" / "Copy link" / "Couldn't copy link" / "Invite not sent"
- [ ] `WAWebOutContactSmsInviteConfirmModal` (contact-picker.tsx): "Invite via SMS" / "Not now" / "Send SMS invites?"
- [ ] `WAWebPDFNErrorModals` (dialog.tsx): "Couldn't load this page"
- [ ] `WAWebPinMenuItem` (context-menu.tsx / dropdown-menu.tsx): "Pin channel" / "Unpin channel"
- [ ] `WAWebPinMessageModal` (message-bubble.tsx): "1 minute" / "15 seconds" / "30 days" / "5 seconds"
- [ ] `WAWebPinnedMessagesBanner` (system-message.tsx / alert-banner.tsx / toast.tsx): "Go to message"
- [ ] `WAWebPipButton` (media-viewer.tsx): "Picture-in-picture mode"
- [ ] `WAWebPipFullscreenToggleButton` (media-viewer.tsx): "Exit full screen" / "Full screen"
- [ ] `WAWebPipSharedVideoPlayer` (media-viewer.tsx): "Open the link" / "The video can't be played."
- [ ] `WAWebPipVideoControls` (media-viewer.tsx): "Audio is disabled" / "Replay" / "Video seek slider"
- [ ] `WAWebPrimaryButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "A new version of WhatsApp is available." / "Make sure your phone has an active internet connection." / "Refresh to update" / "Turn on background sync"
- [ ] `WAWebPsaBlockContactPopup` (contact-picker.tsx): "WhatsApp won't be able to send you messages about new features or tips from this account." / "You may still receive messages with important information about your account or WhatsApp services."
- [ ] `WAWebPttAudioMediaState` (voice-message.tsx / audio-recorder.tsx): "Download voice message" / "Play voice message" / "Upload voice message"
- [ ] `WAWebPttAudioPlayer` (voice-message.tsx / audio-recorder.tsx): "Audio file" / "Pause audio" / "Pause voice message" / "Play audio"
- [ ] `WAWebPttComposerWaveform` (voice-message.tsx / audio-recorder.tsx): "Voice note progress slider"
- [ ] `WAWebPttPauseResumeRecordingButton` (voice-message.tsx / audio-recorder.tsx): "Pause recording" / "Resume recording"
- [ ] `WAWebQuarantinedAttachmentInterstitial` (attach-menu.tsx): "Attachment blocked by strict account settings" / "Content no longer available" / "Make sure you're using the latest version of WhatsApp or ask the other person to resend the attachment."
- [ ] `WAWebQuickRepliesChatlistHeaderDropdownItem` (context-menu.tsx / dropdown-menu.tsx): "Quick replies"
- [ ] `WAWebQuotedMsg` (reply-preview.tsx): "Couldn't find message" / "Status update not found"
- [ ] `WAWebQuotedMsgContent` (reply-preview.tsx): "Payment message • Amount unavailable"
- [ ] `WAWebReactionCellDetailThumb` (reaction-picker.tsx): "Click to open media" / "Couldn't find message"
- [ ] `WAWebRemoveLinkJoinedMembersModal` (message-attachments.tsx (link preview)): "Manage link permissions" / "Remove members" / "These members joined using a group link."
- [ ] `WAWebReportContactDialogV2` (contact-picker.tsx): "If you report and block, this AI won't be able to message or call you." / "If you report and block, this business won't be able to message or call you." / "If you report and block, this person won't be able to message or call you." / "Report and block"
- [ ] `WAWebReportGroupDialogV2` (contact-picker.tsx): "No one in this group will be notified." / "Report and exit" / "Report this group to WhatsApp?" / "The last 5 messages in this group will be forwarded to WhatsApp."
- [ ] `WAWebReportGroupPopup` (contact-picker.tsx): "Only admins are notified when you leave a group."
- [ ] `WAWebReportPopupBase` (dialog.tsx): "Block AI" / "Report to WhatsApp" / "This AI won't be able to message or call you." / "This business won't be able to message or call you."
- [ ] `WAWebReportSpamPopup` (dialog.tsx): "Block AI" / "Block business" / "Block contact" / "Exit group and clear chat"
- [ ] `WAWebReportToAdminPopup` (contact-picker.tsx): "Couldn't send for admin review" / "Send for admin review?" / "Sending for admin review" / "Sent for admin review"
- [ ] `WAWebResumeButterbar` (system-message.tsx / alert-banner.tsx / toast.tsx): "Connecting to WhatsApp" / "Retry now" / "Retrying…"
- [ ] `WAWebRichTextField` (composer.tsx (rich text)): "Add photo" / "Characters remaining:" / "Edit restriction info" / "Open emojis panel"
- [ ] `WAWebSMBDataSharingDrawer` (side-panel.tsx): "Allow Meta to receive information about events" / "Business Tools Terms" / "Couldn't download data report" / "Customer names, email addresses and phone numbers are not shared"
- [ ] `WAWebSMBListsIntroPopup` (dialog.tsx): "Labels are now Lists" / "Lists make it even easier to organize your chats." / "Your current labels will stay the same under Lists."
- [ ] `WAWebSafetyToolsModal` (dialog.tsx): "Back to chat" / "Block contact" / "Here's what you can do" / "Make sure that the country code of the number looks familiar."
- [ ] `WAWebScheduleMessageButton` (message-bubble.tsx): "Schedule message" / "You've reached the maximum number of messages you can schedule"
- [ ] `WAWebScheduledMsgLimitDialog` (message-bubble.tsx): "You've reached the maximum number of messages you can schedule."
- [ ] `WAWebScheduledMsgsReviewText` (message-bubble.tsx): "Review scheduled messages"
- [ ] `WAWebScreenLockChatlistHeaderDropdownItem` (context-menu.tsx / dropdown-menu.tsx): "Lock app" / "Lock app?" / "Some of your messages are still sending."
- [ ] `WAWebScreenLockDrawer` (side-panel.tsx): "Enable app lock" / "Lock with a password" / "Use App lock for privacy" / "When to lock"
- [ ] `WAWebSearchZeroState` (chat-search.tsx / search-input.tsx): "Clear all" / "Clear search history?" / "Recent searches" / "You won't be able to undo this."
- [ ] `WAWebSecurityDrawer` (side-panel.tsx): "Messages and calls in end-to-end encrypted chats stay between you and the people you choose. Not even WhatsApp can read or listen to them." / "Show security notifications on this computer"
- [ ] `WAWebSelectAllMenuBarItem` (contact-picker.tsx): "Deselect all" / "Select all"
- [ ] `WAWebSelectContactsExceptModal` (contact-picker.tsx): "Couldn't get contacts except list. Please try again." / "Couldn't update privacy settings. Please try again." / "Hide About from..." / "Hide last seen from..."
- [ ] `WAWebSelectModal` (contact-picker.tsx): "Deselect all" / "Search contacts" / "Select all" / "Send selected contacts"
- [ ] `WAWebSelectModalSelectedChatList` (chat-list.tsx): "Selected contacts"
- [ ] `WAWebSendFeedbackModal` (dialog.tsx): "By sending, you allow WhatsApp to review related technical info to help address your feedback." / "Couldn't send your feedback. Please try again." / "Describe the technical issue or suggestion..." / "It helps make WhatsApp better for everyone. While we don't share updates on your feedback, it tells us what to improve next."
- [ ] `WAWebSendLinkButton` (message-attachments.tsx (link preview)): "Send link via WhatsApp"
- [ ] `WAWebSharableEventLinkDialogs` (message-attachments.tsx (link preview)): "Event not available" / "Loading event…" / "Something went wrong" / "Something went wrong. Please try again."
- [ ] `WAWebSharableEventNavBarItem` (nav-rail.tsx): "Updates in Events"
- [ ] `WAWebSharePhoneNumberModal` (dialog.tsx): "Not now" / "Share number" / "Share phone number?" / "This business can see your phone number."
- [ ] `WAWebShowExternalStickerFavoriteErrorToast` (sticker-picker.tsx): "Couldn't add this sticker to favorites. Please try again."
- [ ] `WAWebSmsRegistrationConfirmation` (dialog.tsx): "Contact WhatsApp" / "Link device" / "Need help?" / "Register on your phone"
- [ ] `WAWebSmsRegistrationPhoneNumberInput` (primitives (button/badge/checkbox/...)): "Enter your phone number"
- [ ] `WAWebSmsRegistrationSubtitle` (chat-header.tsx / typing-indicator.tsx): "Terms of Service" / "We'll send an SMS to your phone, where you can download WhatsApp and register your account."
- [ ] `WAWebStatusDrawer` (status.tsx): "Status tab drawer"
- [ ] `WAWebStatusLastPostPreview` (status.tsx): "Sending..."
- [ ] `WAWebStatusMentionRenderMsg` (status.tsx): "Status update not found"
- [ ] `WAWebStatusNavBarItem` (status.tsx): "Updates in Status"
- [ ] `WAWebStatusProfilePhotoRing` (status.tsx): "View status"
- [ ] `WAWebStatusSelectContactsModal` (status.tsx): "Close friends" / "Couldn't update privacy settings. Please try again."
- [ ] `WAWebStatusTabHeader` (status.tsx): "Status menu"
- [ ] `WAWebSticker` (sticker-picker.tsx): "Sticker with no label"
- [ ] `WAWebStickerDetailsStickerPackInfo` (sticker-picker.tsx): "Remove From Favorites" / "View this sticker on your phone to learn how to access and use it."
- [ ] `WAWebStickerPackDrawerButton` (sticker-picker.tsx): "Share this pack"
- [ ] `WAWebStickerPackInfoDetailsDrawerModal` (sticker-picker.tsx): "Sticker pack info"
- [ ] `WAWebStickerPanel` (sticker-picker.tsx): "Angry" / "Celebrate" / "Greetings" / "Happy"
- [ ] `WAWebStickerPanelContent` (sticker-picker.tsx): "Search via WhatsApp sticker store"
- [ ] `WAWebStickerPanelContentStickerItem` (sticker-picker.tsx): "Copy sticker image" / "Remove from Favorites" / "Remove from recents" / "Send sticker"
- [ ] `WAWebStickerPanelContentStickerPackStickersFavorite` (sticker-picker.tsx): "You haven't favorited any stickers yet"
- [ ] `WAWebStickerPanelContentStickerPackStickersRecentMd` (sticker-picker.tsx): "You haven't sent any stickers yet"
- [ ] `WAWebStickerSuggestionResults` (sticker-picker.tsx): "Show more results"
- [ ] `WAWebStickersDetailsDrawerModal` (sticker-picker.tsx): "Send to this chat" / "Sticker details"
- [ ] `WAWebSubgroupJoinModal` (dialog.tsx): "Select a group admin" / "You can't join this group. This group is no longer available."
- [ ] `WAWebSubgroupSwitcherButton` (primitives (button/badge/checkbox/...)): "Subgroup switcher"
- [ ] `WAWebSupportChatConfirmationModal` (dialog.tsx): "WhatsApp Support has received your request and will start a chat with you shortly."
- [ ] `WAWebSuspendedGroupModalV2` (contact-picker.tsx): "Delete group for me" / "No messaging, adding members, downloading or forwarding media." / "See group" / "This group is no longer available"
- [ ] `WAWebSuspendedOrTerminatedGroupMsgBarV2` (composer.tsx): "Delete group" / "Delete group for me" / "Request review"
- [ ] `WAWebSuspiciousLinkPopup` (message-attachments.tsx (link preview)): "Open link" / "Suspicious link" / "This link contains unusual characters. It may be trying to appear as another site."
- [ ] `WAWebTerminatedGroupMsgBar` (composer.tsx): "This group is no longer available"
- [ ] `WAWebTextBubbleChevron` (message-bubble.tsx): "Open message options"
- [ ] `WAWebTextBubbleMeta` (message-bubble.tsx): "Kept message"
- [ ] `WAWebTextBubbleRow` (message-bubble.tsx): "For more options, press left or right arrow key to access context menu" / "This is a disappearing message" / "You:"
- [ ] `WAWebTosGatedModal` (dialog.tsx): "WhatsApp's terms and privacy policy update"
- [ ] `WAWebUnjoinedGroupsModal` (contact-picker.tsx): "No groups found"
- [ ] `WAWebUnknownContactSection` (contact-picker.tsx): "Contact is blocked" / "Matches this number" / "Unknown contact"
- [ ] `WAWebUpcomingEventCell` (chat-list.tsx): "Creator" / "Maybe" / "Not going" / "Not responded"
- [ ] `WAWebUserSubtitle` (chat-header.tsx / typing-indicator.tsx): "Message yourself" / "Official Meta account" / "Official WhatsApp account" / "Uses AI from Meta"
- [ ] `WAWebVcardModalDetails` (dialog.tsx): "Birthday" / "Nickname"
- [ ] `WAWebVcardWidChoiceModal` (dialog.tsx): "Choose a phone number"
- [ ] `WAWebVideoPlaybackSpeedButton` (message-media.tsx / message-attachments.tsx): "1.0×" / "1.5×" / "2.0×"
- [ ] `WAWebVideoPreview` (message-media.tsx / message-attachments.tsx): "This video is playing in picture in picture."
- [ ] `WAWebViewRepliesThreadsModal` (dialog.tsx): "Replies"
- [ ] `WAWebWallpaperDrawer` (side-panel.tsx): "Set chat wallpaper"
- [ ] `WAWebWebSearchPopup` (chat-search.tsx / search-input.tsx): "Couldn't search the web. Check your computer's internet connection and try again." / "Search web" / "Would you like to search this on the web? This will upload the message to Google."
- [ ] `WAWebWhatsNewModal` (dialog.tsx): "Continue" / "What’s new on WhatsApp Web" / "What’s new on WhatsApp for Windows"
- [ ] `WDSDatePickerCalendarHeader` (system-message.tsx / alert-banner.tsx / toast.tsx): "Next month" / "Previous month"
- [ ] `WDSDatePickerTextFieldTrigger` (system-message.tsx / alert-banner.tsx / toast.tsx): "Invalid date" / "Open calendar"
- [ ] `WDSDialogProfilePhoto` (side-panel.tsx): "Add photo" / "Edit photo"

## Ported

- [x] `BaseTooltip`
- [x] `WAWebApp`
- [x] `WAWebAppLockConfirmationDialog`
- [x] `WAWebBlockedDrawer`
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
- [x] `WAWebDefenseModeLockedInterstitial`
- [x] `WAWebDragAndDrop`
- [x] `WAWebEmptyState`
- [x] `WAWebEmptyStateActionTile`
- [x] `WAWebEmptyStateModule`
- [x] `WAWebFacePile`
- [x] `WAWebGroupChatProfilePicture`
- [x] `WAWebHdMark`
- [x] `WAWebMessageLargeEmoji`
- [x] `WAWebMessageMultiEmoji`
- [x] `WAWebMessageStaticSingleEmoji`
- [x] `WAWebMuteRow`
- [x] `WAWebPasscodeRemoval`
- [x] `WAWebPasscodeSetup`
- [x] `WAWebPopover`
- [x] `WAWebReactionDetailsList`
- [x] `WAWebReactionDetailsListItem`
- [x] `WAWebReactionDetailsPane`
- [x] `WAWebScheduledChatPreview`
- [x] `WAWebSpoiler`
- [x] `WAWebStatusImageRing`
- [x] `WAWebSupportOfflinePopUp`
- [x] `WAWebTempBanScreen`
- [x] `WAWebText`
- [x] `WAWebTextLineClamp`
- [x] `WAWebViewOnceSunset`
- [x] `WDSActionTile`
- [x] `WDSActionTileGroup`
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

### message-bubble.tsx (48)

`WAWebAddOnBubble`, `WAWebAutomatedGreetingMessageText`, `WAWebChatMessage`, `WAWebChatMsgSymbol`, `WAWebConversation`, `WAWebConversationBackground`, `WAWebConversationMsgsMenuV2`, `WAWebConversationPanel`, `WAWebConversationPanelMultiSelectBar`, `WAWebFailedMessageModal`, `WAWebInteractiveBubble`, `WAWebInteractiveMessageCarousel`, `WAWebMessageBubbleHiddenText`, `WAWebMessageButtons`, `WAWebMessageCheckbox`, `WAWebMessageCiphertext`, `WAWebMessageCommunityEmptySubgroupWelcomeTitle`, `WAWebMessageCommunityGeneralChatWelcomeTitle`, `WAWebMessageCommunityWelcomeMemberTitle`, `WAWebMessageContentBox`, `WAWebMessageDisclaimerText`, `WAWebMessageEditActionsModal`, `WAWebMessageEditMsgPreview`, `WAWebMessageForwardedIndicator`, `WAWebMessageHistoryNoticeMessage`, `WAWebMessageList`, `WAWebMessageLocation`, `WAWebMessageRow`, `WAWebMessageTextBody`, `WAWebMessageTextBubble`, `WAWebMessageTopIndicatorText`, `WAWebMsgFailIcon`, `WAWebMsgPreview`, `WAWebOversizedMessage`, `WAWebReportMsgPopup`, `WAWebReportedMsg`, `WAWebSplitMessageInteractions`, `WAWebSplitMessageSelectionCheckbox`, `WAWebSplitMessageTail`, `WAWebStarredMsg`, `WAWebStarredMsgTitle`, `WAWebTextBubble`, `WAWebTextBubbleActionButtons`, `WAWebTextBubbleAuthorAnnotation`, `WAWebTextBubbleContent`, `WAWebTextBubbleFailIcon`, `WAWebTrackableMessageComponent`, `WAWebUnifiedResponseBubble`

### message-media.tsx / message-attachments.tsx (48)

`WAWebAlbumMessageComponent`, `WAWebChatInfoMediaSection`, `WAWebChatLastMsgMediaThumb`, `WAWebChatQuotedMsgThumbnailIcon`, `WAWebContactImage`, `WAWebDocStateControls`, `WAWebFilePicker`, `WAWebGroupChatImage`, `WAWebIcDocBaseIcon`, `WAWebImageCarousel`, `WAWebInstantQuotedMsgThumbnailIcon`, `WAWebMediaAlbumGrid`, `WAWebMediaAutoDownloadDrawer`, `WAWebMediaAutoDownloadQualityDrawer`, `WAWebMediaBubble`, `WAWebMediaDocument`, `WAWebMediaHubLoadingSkeletons`, `WAWebMediaHubNavBarItem`, `WAWebMediaLinkPreview`, `WAWebMediaLinkPreviewDescription`, `WAWebMediaLinkPreviewImage`, `WAWebMediaLinkPreviewImageLayout`, `WAWebMediaLinkPreviewTitle`, `WAWebMediaMsgPreview`, `WAWebMediaMsgPreviewQuotedMsgThumbnailIcon`, `WAWebMediaMsgTooLargeFailIcon`, `WAWebMediaStage`, `WAWebMediaStateControlDownload`, `WAWebMediaStateControls`, `WAWebMediaThumbnail`, `WAWebMediaTimeLeftEta`, `WAWebMediaUploadQualityDrawer`, `WAWebMediaVideo`, `WAWebMessageAlbumRow`, `WAWebMessageLoadingMedia`, `WAWebMessageThumbShadeTop`, `WAWebMessageVcardDocument`, `WAWebMsOfficeDocIcon`, `WAWebPDFNHeaderImage`, `WAWebProfileImage`, `WAWebQuotedMsgQuotedMedia`, `WAWebRenderAlbumPreviewIcon`, `WAWebRenderDocumentPreviewIcon`, `WAWebSocialMediaTrustSignals`, `WAWebStackedCirclesImage`, `WAWebStatusThumbnail`, `WAWebVideo`, `WAWebVideoAvatarContent`

### primitives (button/badge/checkbox/...) (43)

`WAWebAndroidTabletIllustration`, `WAWebAnimatedPillWidth`, `WAWebBadge`, `WAWebBaseShimmerComponents`, `WAWebButton`, `WAWebChatInstantPill`, `WAWebChevronButton`, `WAWebCommandPaletteInput`, `WAWebConnectedPillButtons`, `WAWebCountryPhoneNumberInput`, `WAWebDebouncedLoadingScreen`, `WAWebExpandableText`, `WAWebFlatListLoadingSpinnerItem`, `WAWebHdDownloadButton`, `WAWebIconButton`, `WAWebIconTabs`, `WAWebInactiveTabRedirectOnMount`, `WAWebListButton`, `WAWebManageListButton`, `WAWebMentionPill`, `WAWebOpenMeTab`, `WAWebPhoneNumberInput`, `WAWebPill`, `WAWebProgressBar`, `WAWebProgressRing`, `WAWebRadio`, `WAWebResponsesListShimmer`, `WAWebSharableEventNewBadgeTag`, `WAWebSignupLoadingSpinner`, `WAWebSpinner`, `WAWebTabs`, `WAWebUnstyledButton`, `WDSBadge`, `WDSBaseCheckbox`, `WDSBaseRadio`, `WDSButton`, `WDSChip`, `WDSListItemSwitchAddOn`, `WDSSpinner`, `WDSSpinnerElement`, `WDSSwitch`, `WDSText`, `WDSTextField`

### context-menu.tsx / dropdown-menu.tsx (42)

`WAWebActionMenuItem`, `WAWebArchivedChatlistHeaderDropdownItem`, `WAWebAttachMenuPopup`, `WAWebCellMenuItem`, `WAWebChatCellContextMenuV2`, `WAWebChatContextMenuItemAddContact`, `WAWebChatContextMenuItemArchive`, `WAWebChatContextMenuItemDelete`, `WAWebChatContextMenuItemLock`, `WAWebChatContextMenuItemMarkUnread`, `WAWebChatContextMenuItemMute`, `WAWebChatContextMenuItemViewInfo`, `WAWebChatListFilterLabelsDropdownMenu`, `WAWebChatListMenuItem`, `WAWebChatlistHeaderDropdown`, `WAWebComposeBoxPanelsMenuButton`, `WAWebDropdown`, `WAWebDropdownItem`, `WAWebDropdownItemSeparator`, `WAWebDropdownV2`, `WAWebGroupMenuDropdown`, `WAWebListsChatlistHeaderDropdownItem`, `WAWebLogoutChatlistHeaderDropdownItem`, `WAWebMarkUnreadMenuItem`, `WAWebMenu`, `WAWebMenuBar`, `WAWebMenuItem`, `WAWebMessageMenu`, `WAWebMuteMenuItem`, `WAWebNewGroupChatlistHeaderDropdownItem`, `WAWebPanelsMenu`, `WAWebPanelsMenuTab`, `WAWebPanelsMenuTabMarker`, `WAWebPerformantMenu`, `WAWebSelectChatsChatlistHeaderDropdownItem`, `WAWebSelectMenuItem`, `WAWebStarredChatlistHeaderDropdownItem`, `WAWebStaticMenuItem`, `WAWebSwitchMenuItem`, `WAWebUimUieMenu`, `WDSMenu`, `WDSMenuItem`

### system-message.tsx / alert-banner.tsx / toast.tsx (40)

`WAWebActionToast`, `WAWebBanner`, `WAWebButterbar`, `WAWebChatUnreadAnnotation`, `WAWebConversationBanner`, `WAWebConversationNewBanner`, `WAWebConversationPanelBanner`, `WAWebCoolOffNuxBanner`, `WAWebDivider`, `WAWebErrorTooltip`, `WAWebEventDateBlock`, `WAWebLoggedOutBanner`, `WAWebMessageDateMarker`, `WAWebMessageHistoryBundleInfoNotification`, `WAWebMessageNotification`, `WAWebMessageStickyDateMarker`, `WAWebMessageUnread`, `WAWebNoticeButterbar`, `WAWebNuxBannerText`, `WAWebNuxBanners`, `WAWebNuxCoachmark`, `WAWebOpenEphemeralKicNux`, `WAWebPinnedMessagesBannerBody`, `WAWebReportToAdminNewReportBanner`, `WAWebSubgroupSuggestionsBanner`, `WAWebToast`, `WAWebToastbar`, `WAWebTooltip`, `WAWebUimUieTooltip`, `WDSBanner`, `WDSDatePicker`, `WDSDatePickerFooter`, `WDSDatePickerMonthYearTakeover`, `WDSDatePickerPopover`, `WDSDatePickerTrigger`, `WDSSectionDivider`, `WDSToast`, `WDSToastElements`, `WDSToastListDeferred`, `WDSTooltip`

### side-panel.tsx (34)

`WAWebChatInfoActionButton`, `WAWebChatInfoDrawerBlock`, `WAWebChatInfoDrawerRow`, `WAWebChatInfoDrawerSection`, `WAWebChatInfoExpandButton`, `WAWebChatInfoStarredCount`, `WAWebCommonGroupInfoDescriptionSection`, `WAWebContactEditDrawerLayoutV1`, `WAWebContactInfoCardRenderMsg`, `WAWebDefaultAddProfilePicture`, `WAWebDefaultProfilePicture`, `WAWebDrawer`, `WAWebDrawerBlock`, `WAWebDrawerBody`, `WAWebDrawerButton`, `WAWebDrawerButtonRefreshed`, `WAWebDrawerHeader`, `WAWebDrawerResolver`, `WAWebDrawerSection`, `WAWebDrawerSectionRefreshed`, `WAWebExistingGroupPermissionsDrawer`, `WAWebGlobalChatThemeDrawer`, `WAWebGroupInfoEventsSection`, `WAWebGroupInfoPhoto`, `WAWebGroupInfoSeparator`, `WAWebInitialsProfilePicture`, `WAWebLabelsInfoDrawerLabelWell`, `WAWebLoadingDrawer`, `WAWebNewGroupPermissionsDrawer`, `WAWebProfileNavBarItem`, `WAWebProfilePicPicker`, `WAWebSecurityDrawerSection`, `WDSProfilePhoto`, `WDSProfilePhotoSegmentedRing`

### composer.tsx (rich text) (33)

`WAWebBlockQuoteMutatorComponent`, `WAWebBoldMutatorComponent`, `WAWebBulletedListItemMutatorComponent`, `WAWebBulletedListMutatorComponent`, `WAWebChatTextMentionMutatorComponent`, `WAWebCodeMutatorComponent`, `WAWebEmojiMutatorComponent`, `WAWebHighlightMutatorComponent`, `WAWebInlineCodeMutatorComponent`, `WAWebItalicMutatorComponent`, `WAWebLexicalTypeAheadList`, `WAWebLexicalTypeAheadRow`, `WAWebLexicalWAWebMenu`, `WAWebLinkMutatorComponent`, `WAWebLongLinkMutatorComponent`, `WAWebMentionAllMutatorComponent`, `WAWebMentionMutatorComponent`, `WAWebMentionMutatorComponentBase`, `WAWebNumberedListItemMutatorComponent`, `WAWebNumberedListMutatorComponent`, `WAWebPhoneNumberMutatorComponent`, `WAWebRichTextFieldEmojiTextBlock`, `WAWebRichTextHeading`, `WAWebRichTextInput`, `WAWebRichTextInputContentEditable`, `WAWebShortNameTextMentionMutatorComponent`, `WAWebSpoilerMutatorComponent`, `WAWebStrikethroughMutatorComponent`, `WAWebSuspiciousLinkMutatorComponent`, `WAWebTextMentionMutatorComponent`, `WAWebWDSRichTextField`, `WDSRichTextField`, `WDSRichTextShell`

### contact-picker.tsx (28)

`WAWebCompactSelectionRow`, `WAWebContactPhoneNumberField`, `WAWebContactPhoneNumberReadOnlyField`, `WAWebCountrySelectorPopup`, `WAWebDeleteSelectedChatsPopup`, `WAWebGroupAddResultDialogs`, `WAWebGroupHistoryParticipantAvatarRow`, `WAWebGroupHistoryPostJoinConfirmPopup`, `WAWebGroupInviteFailureDialog`, `WAWebGroupInviteLockModal`, `WAWebGroupInviteeList`, `WAWebGroupJoinModalBase`, `WAWebGroupMembershipFormPermissionsRow`, `WAWebLoadingPhotoPicker`, `WAWebMultiSelectListHotKeys`, `WAWebMultiSkinTonePicker`, `WAWebOpenGroupEmailInvites`, `WAWebOutContactInviteButton`, `WAWebParticipantsList`, `WAWebPerformantSelect`, `WAWebRenderGroupInvitePreviewIcon`, `WAWebReportContactPopup`, `WAWebSelect`, `WAWebSelectButton`, `WAWebSelectModalFooter`, `WAWebSuspendedGroupModal`, `WAWebUnblockContactDialogV2`, `WDSButtonGroup`

### dialog.tsx (23)

`WAWebBookingConfirmationHeader`, `WAWebConfirmPopup`, `WAWebConfirmationModal`, `WAWebDownloadLogsPopup`, `WAWebIconPopup`, `WAWebKeepInChatWarningDialog`, `WAWebKeyboardShortcutsPopup`, `WAWebLoadingConfirmPopup`, `WAWebLoadingModal`, `WAWebModal`, `WAWebModalsListModal`, `WAWebMutePopup`, `WAWebOpenWhatsNewDialog`, `WAWebPDFNModal`, `WAWebPDFNWhatsAppModal`, `WAWebPhotoViewerModal`, `WAWebThemePopup`, `WAWebUnexpectedFatalErrorModal`, `WAWebUserConfirmationModal`, `WDSConfirmDialog`, `WDSConfirmDialogVerificationField`, `WDSDialog`, `WDSIntroDialog`

### chat-list.tsx (19)

`WAWebCellFrame`, `WAWebCellFrameV2`, `WAWebCellV2`, `WAWebChatListEncryptionInfoDialog`, `WAWebChatListTimestamp`, `WAWebChatTimestamp`, `WAWebChatUnreadCount`, `WAWebChatlistBanners`, `WAWebChatlistHeaderV2`, `WAWebChatlistPanelDrawerButton`, `WAWebChatlistPanelFunctional`, `WAWebChatlistPanelNuxBanners`, `WAWebChatlistWrappedItem`, `WAWebChatsNavBarItem`, `WAWebFavoriteCell`, `WAWebListFilterButton`, `WAWebNuxQuickPromotionChatListBanner`, `WAWebWindowsArchivedChatsNavBarItem`, `WAWebWindowsLockedChatsNavBarItem`

### voice-message.tsx / audio-recorder.tsx (15)

`WAWebPttAudioBody`, `WAWebPttAudioBubble`, `WAWebPttAudioMessageComponent`, `WAWebPttAudioStatus`, `WAWebPttAudioStatusBadge`, `WAWebPttCancelButton`, `WAWebPttCloseButton`, `WAWebPttComposer`, `WAWebPttComposerRangeInput`, `WAWebPttMessageComponent`, `WAWebPttMessageWaveform`, `WAWebPttMicrophoneRecovery`, `WAWebPttPlayPauseButton`, `WAWebPttSendButton`, `WAWebPttStartRecordingButton`

### emoji-picker.tsx / emoji.tsx (11)

`WAWebEmoji`, `WAWebEmojiGridPicker`, `WAWebEmojiPanel`, `WAWebEmojiPanelContentEmojiRow`, `WAWebEmojiPanelMenuSectionIcon`, `WAWebEmojiPickerOption`, `WAWebEmojiRowPicker`, `WAWebEmojiSkinTonePicker`, `WAWebEmojiText`, `WAWebMessageAnimatedEmoji`, `WAWebReactionEmoji`

### sticker-picker.tsx (10)

`WAWebAttachMenuPopupItemStickers`, `WAWebControlledAnimatedSticker`, `WAWebMessageGroupedStickerCheckbox`, `WAWebMessageStickerBubble`, `WAWebMessageStickerMediaControl`, `WAWebStickerCreateButton`, `WAWebStickerPanelContentDiscoveryDeferred`, `WAWebStickerPanelContentEmpty`, `WAWebStickerPanelContentStickerSearchResultsScrollGrid`, `WAWebStickerPanelContentStickersScrollGridPresentational`

### chat-search.tsx / search-input.tsx (10)

`WAWebMenuSearch`, `WAWebMessageForwardedIndicatorSearchTheWeb`, `WAWebMultiSearchModal`, `WAWebSearchFilterChip`, `WAWebSearchPluginBingIconIcon`, `WAWebSearchPluginGoogleIconIcon`, `WAWebSearchTheWebModal`, `WAWebSearchZeroStateRecentSearchItem`, `WAWebSelectModalSearchBox`, `WDSSearchBar`

### media-viewer.tsx (10)

`WAWebGalleryMsg`, `WAWebLoadingMediaViewer`, `WAWebMediaGalleryHeader`, `WAWebPipCloseButton`, `WAWebPipFloatingMsgVideoPlayer`, `WAWebPipFloatingVideoPlayer`, `WAWebPipMsgVideoPlayer`, `WAWebPipOverlay`, `WAWebPipShade`, `WAWebPipVideoRefControls`

### attach-menu.tsx (9)

`WAWebAttachMediaViewOnceInChat`, `WAWebAttachMenuBarItem`, `WAWebAttachMenuPopupItemAudio`, `WAWebAttachMenuPopupItemCamera`, `WAWebAttachMenuPopupItemContacts`, `WAWebAttachMenuPopupItemDocuments`, `WAWebAttachMenuPopupItemPhotos`, `WAWebAttachMenuPopupItemPolls`, `WAWebAttachMenuPopupItemQuestion`

### status.tsx (9)

`WAWebStatusCell`, `WAWebStatusChatlistRing`, `WAWebStatusHoverPrefetch`, `WAWebStatusList`, `WAWebStatusListHeader`, `WAWebStatusLoadingRingOverlay`, `WAWebStatusMainPane`, `WAWebStatusMainPaneEntry`, `WAWebStatusRingProfilePhoto`

### chat-header.tsx / typing-indicator.tsx (8)

`WAWebChatSubtitleText`, `WAWebCommonGroupSubtitle`, `WAWebLabelChatHeaderButton`, `WAWebMessageBubbleTypingIndicator`, `WAWebMessageKeptBySubtitle`, `WAWebReportedMsgSubtitle`, `WAWebTypingIndicator`, `WAWebTypingIndicatorRecording`

### message-attachments.tsx (link preview) (7)

`WAWebActionLinkButterbar`, `WAWebContactInfoLinkedAccountRow`, `WAWebExternalLink`, `WAWebForwardedInfoHeaderLink`, `WAWebMessageEditLinkPreviewPanel`, `WAWebUnifiedResponseLinkifiedText`, `WDSTextualLink`

### composer.tsx (6)

`WAWebComposeBoxPopupPanel`, `WAWebComposeBoxPopupPanels`, `WAWebComposeBoxSendButton`, `WAWebDeleteUnblockMsgBar`, `WAWebMessageComposer`, `WAWebSuspendedGroupMsgBar`

### reaction-picker.tsx (5)

`WAWebReactionDetailsPaneTitle`, `WAWebReactionsBubble`, `WAWebReactionsPanel`, `WAWebSendReactionsTray`, `WAWebSendReactionsTrayV2`

### shortcuts-dialog.tsx (5)

`WAWebCommandPalette`, `WAWebKeyboardHotKeys`, `WAWebKeyboardListHotKeys`, `WAWebKeyboardShortcut`, `WAWebKeyboardTopLevelHotKeys`

### gif-picker.tsx (5)

`WAWebGifPanel`, `WAWebGifPanelGifSearch`, `WAWebGifPanelMenuSectionIcon`, `WAWebGifPanelMenuSectionTab`, `WAWebMessageGifState`

### poll-composer.tsx (2)

`WAWebPollOptionImage`, `WAWebQuestionReplyQuotedMessage`

### reply-preview.tsx (2)

`WAWebQuotedMsgAdminGroupName`, `WAWebStatusLoadingQuoted`

### avatar.tsx (1)

`WAWebPhotoCaptureCameraRecovery`

### nav-rail.tsx (1)

`WAWebMeTabNavBarItem`

### message-info.tsx / message-status.tsx (1)

`WAWebChatMsgAck`

### expression-panel.tsx (1)

`WAWebComposeBoxExpressionPanels`

### media-composer.tsx (1)

`WAWebMessageCaption`

## No own UI

`BaseBadge`, `BaseButton`, `BaseButtonV3`, `BaseCellLayout`, `BaseCheckbox`, `BaseContextualLayer`, `BaseFocusRing`, `BaseHeading`, `BaseImage`, `BaseInlinePressable`, `BaseInput`, `BaseLink`, `BaseLinkV2`, `BaseMenu`, `BaseNestedPressableHack_DO_NOT_USE`, `BasePopover`, `BasePopoverDownEdgeArrow.svg`, `BasePopoverDownInsetArrow.svg`, `BasePopoverRightEdgeArrow.svg`, `BasePopoverRightInsetArrow.svg`, `BaseProfilePhoto`, `BaseRadio`, `BaseScrollableArea`, `BaseSvgImage`, `BaseSwitch`, `BaseTextInputV2`, `BaseTextV2`, `BaseTheme`, `BaseToast`, `BaseTooltipGroup`, `BaseView`, `BaseViewHideable`, `CheckmarkCircleFillIOS.svg`, `CometComponentWithKeyCommands`, `CometExceptionDialog`, `CometNoopExceptionDialog`, `CometPressable`, `CometPressableOverlay`, `CometThemeInfraBaseTheme`, `CometVirtualization`, `ExclamationmarkCircleFillIOS.svg`, `FDSTextContext_Old`, `FocusGroup`, `FocusRegion`, `FocusWithinHandler`, `MLCComposer`, `MLCHealthInstrumentationPlugin__INTERNAL`, `MLCInstrumentationPluginDeferred__INTERNAL`, `MLCInstrumentationPlugin__INTERNAL`, `MLCInteractionInstrumentationPlugin__INTERNAL`, `MLCTypingPerformancePlugin__INTERNAL`, `MagnifyingglassIOS.svg`, `Pressable`, `PressableText`, `ReactContextMenuEvent`, `ReactFocusEvent`, `ReactHoverEvent`, `ReactKeyboardEvent`, `ReactPressEvent`, `ReactUseEvent`, `RecoverableViolationWithComponentStack`, `ScreenReaderText`, `ServerHTML`, `VultureJSDeadComponent`, `WAWebAccessibility`, `WAWebAnimationGroupItem`, `WAWebAppInitializer`, `WAWebAttachMenuPopupItemEvents`, `WAWebBar`, `WAWebBox`, `WAWebCellRequest`, `WAWebChatAction`, `WAWebChatLisFunctionalPageNav`, `WAWebChatParticipantUtils`, `WAWebChatThemeCanvas`, `WAWebClickable`, `WAWebClickableLink`, `WAWebComposerPathfinderPlugin`, `WAWebConflict`, `WAWebContentPlaceholder`, `WAWebCopyPasteCopyable`, `WAWebCopyPasteCopyableArea`, `WAWebCopyPasteSelectable`, `WAWebDashes`, `WAWebEditorInitialSelectionPlugin`, `WAWebEditorInitialStatePlugin`, `WAWebEditorStatePlugin`, `WAWebEmojiPanelSearchResultsAnnouncement`, `WAWebEmojisPlugin`, `WAWebFailIcon`, `WAWebFavicon`, `WAWebFilledIcon`, `WAWebFlatList`, `WAWebFlex`, `WAWebFlexBox`, `WAWebFlexItem`, `WAWebFloatingToolbarPlugin`, `WAWebGroupInviteUtils`, `WAWebHatchCommandPickerPlugin`, `WAWebHeader`, `WAWebHelpItemIcon`, `WAWebHeroInteraction`, `WAWebIcPresentationIcon`, `WAWebIcSpreadsheetIcon`, `WAWebIdleComponent`, `WAWebImg`, `WAWebImgWithFallback`, `WAWebInstantCardPlaceholder`, `WAWebInstantStackRow`, `WAWebJsxSerializer`, `WAWebKeyboardRotateFocus`, `WAWebKeyboardRotateFocusArrows`, `WAWebKeyboardRotateFocusModal`, `WAWebL10NEnumeration`, `WAWebListIcon`, `WAWebListIconStacked`, `WAWebLottieSticker`, `WAWebMain`, `WAWebManageCollectionIntegrityBanner`, `WAWebMapPlaceholderIcon`, `WAWebMediaDocumentBubbleActions`, `WAWebMediaGalleryMediaCanvas`, `WAWebMembershipApprovalRequestsBanner`, `WAWebMentionsPlugin`, `WAWebMenuController`, `WAWebMessageBubbleActions`, `WAWebMessageNotificationHelpers`, `WAWebMessagePlaceholder`, `WAWebMessageSpacerText`, `WAWebMoveResizeComponent`, `WAWebMoveResizeDragArea`, `WAWebMoveResizeResizers`, `WAWebName`, `WAWebNuxCollectionsBanner`, `WAWebObjectFit`, `WAWebOrgNameWithIcon`, `WAWebPDFNContentElement`, `WAWebPDFNSanitizedSvg`, `WAWebPasswordInputWithEmojiSupport`, `WAWebPathfinder`, `WAWebPathfinderHeldBackScope`, `WAWebPathfinderLifecycleOwner`, `WAWebPinNotches`, `WAWebPnhSelfDisplayName`, `WAWebPopoverArrow`, `WAWebProxied`, `WAWebPttAudioFilePlaceholder`, `WAWebQuickActionSection`, `WAWebQuickPromotionSanitize`, `WAWebQuickRepliesPluginResult`, `WAWebRequestPhoneNumberMessage`, `WAWebRequestReviewReasonScreenDrawer`, `WAWebResizeObserver`, `WAWebRgbaCanvas`, `WAWebRichTextInputPlugins`, `WAWebRound`, `WAWebRoundShape`, `WAWebRow`, `WAWebSectionHeader`, `WAWebSelectableAvatar`, `WAWebShape`, `WAWebShapeIcon`, `WAWebSharableEventInviteActions`, `WAWebSolidColorGrid`, `WAWebSolidColorSwatch`, `WAWebSpacerText`, `WAWebSpoilerParticlesCanvas`, `WAWebSquircleIcon`, `WAWebSquircleStroke`, `WAWebStartup`, `WAWebStateHoc_DEPRECATED`, `WAWebStickerAnimationCanvas`, `WAWebStickerControlledAnimationCanvas`, `WAWebStickerLikeMsgPlaceholder`, `WAWebStickerOverlayAnimation`, `WAWebStickerReactionPlaceholder`, `WAWebStockWallpaperLayer`, `WAWebStrictMode`, `WAWebSubgroupSendRequestModal`, `WAWebSupportCarouselChevronBtn`, `WAWebSystemMessageWithSingleCTA`, `WAWebTPDummy`, `WAWebTag`, `WAWebTailInIcon`, `WAWebTextBubbleSpacer`, `WAWebTextFormatPreviewPlugin`, `WAWebTextFormatShortcutsPlugin`, `WAWebTextUtils`, `WAWebTimerHoc_DEPRECATED`, `WAWebTransitionPrimitive`, `WAWebTriangle`, `WAWebUimUie`, `WAWebUimUieItem`, `WAWebUnmountSignalHoc_DEPRECATED`, `WAWebVersionInfo`, `WAWebWaChatPsaIcon`, `WAWebWaLogoIcon`, `WAWebWaWordmarkIcon`, `WAWebWallpaperColorGrid`, `WAWebWhatsAppAppIcon`, `WAWebWindowsScalingControl`, `WAWebWorkDirectory`, `WDSBullet`, `WDSBulletList`, `WDSContextualLayer`, `WDSListItemPopoutAddOn`, `WDSMenuBarItem`, `WDSMenuBarItemWithWDSMenu`, `WDSSvgComponentBase`, `WDSTextLayout`, `WebPressable`, `WebViewHideable`, `XPlatReactFocusRegion`, `XmarkCircleFillIOS.svg`, `useDynamicVirtualizationMargin`, `useTimeoutStateSinceFirstMounting`, `useWAWebCagEventsAwarenessBanner`, `useWAWebCappingSubscriptionToast`, `useWAWebCappingWarningBanner`, `useWAWebConversationPanelFiller`, `useWAWebConversationPanelSelectionMenu`, `useWAWebGroupMembershipFormJoin`, `useWAWebIsReadyToShowStickers`, `useWAWebSharableEventNewChatPinnedItems`, `useWAWebTeeChatNotAvailableOnWebBanner`, `useWeightedScrollSpeedRef`

## Out of scope

`BaseAspectRatioContainer`, `BaseButtonInternal`, `BaseContextualLayerAnchorRoot`, `BaseContextualLayerDefaultContainer`, `BaseDOMContainer`, `BaseLinkInternal`, `BasePopoverSVGArrowContainer`, `BasePortal`, `BaseTextV2SpanWrapper`, `BaseTextV2TooltipWrapper`, `BaseThemeProvider`, `BaseToastContentWrapper`, `BaseTooltipTargetWrapper`, `CometErrorBoundary`, `CometKeyCommandWrapper`, `CometPressableOverlayContainer`, `CometThemeInfraBaseThemeContext`, `ErrorBoundary`, `GlobalVideoPortsProvider`, `HiddenSubtreeContextProvider`, `MLCMetadataContext`, `WAWebA2uiInteractiveBubble`, `WAWebAGMCtwaMessage`, `WAWebAGMSignupMessage`, `WAWebAcp2ComposerNotice`, `WAWebAcp2Drawer`, `WAWebAcp2DrawerView`, `WAWebAcp2SendFailIcon`, `WAWebAcp2SendFailView`, `WAWebActiveAccountInfoContext`, `WAWebAdCreationDropdownItem`, `WAWebAdaptiveLayoutContext`, `WAWebAdaptiveLayoutRoot`, `WAWebAddGroupParticipantGroupHistoryContext`, `WAWebAddGroupParticipantGroupHistoryContextProvider`, `WAWebAddOnBubblesContainer`, `WAWebAddToCartIcon`, `WAWebAdsCreationChatlistHeaderDropdownItem`, `WAWebAiHubNavBarItem`, `WAWebAiModeSelector`, `WAWebAlternateDeviceLinkingLink`, `WAWebAppContext`, `WAWebAppDownloadScreen`, `WAWebAppRootInteractionContext`, `WAWebAttachMenuPopupItemCatalog`, `WAWebAttachMenuPopupItemOrders`, `WAWebAttachMenuPopupPix`, `WAWebAttachMenuPopupUprPaymentRequest`, `WAWebAttachmentLoaderButton`, `WAWebBetaIcon`, `WAWebBetaNavBarItem`, `WAWebBizAGMCatalogCta`, `WAWebBizAGMFlowCta`, `WAWebBizAGMSignupHeader`, `WAWebBizAGMWebsiteCta`, `WAWebBizAIAppointmentsQEExposureRoot`, `WAWebBizAIQEExposureHost`, `WAWebBizAdCreationEntryPointModal`, `WAWebBizAdCreationLoadingFallback`, `WAWebBizAdCreationNavBarItem`, `WAWebBizAdCreationReturnBoundary`, `WAWebBizAdManagementLoadingFallback`, `WAWebBizAdsErrorPopup`, `WAWebBizAgentSmbOffboardingMsgBar`, `WAWebBizAgentTerminationModal`, `WAWebBizAgentTerminationMsgBar`, `WAWebBizAiBlockMsgBar`, `WAWebBizAiEditLearnBanner`, `WAWebBizAiMessageEditPostEditHintProvider`, `WAWebBizAiMessageEditPostEditHintSlot`, `WAWebBizAiMetaOneDialogHost`, `WAWebBizAiMetaOneUnavailableRequest`, `WAWebBizAiMuteUnmuteErrorDrawer`, `WAWebBizAiRepliesControlPopup`, `WAWebBizAiSmartComposerAccentFrame`, `WAWebBizAiSmartComposerStatusPlaceholder`, `WAWebBizBot1pLearnMore`, `WAWebBizBotLearnMoreContentData`, `WAWebBizBotTos`, `WAWebBizBotTosContent`, `WAWebBizBrandingLine`, `WAWebBizBroadcastCreationGate`, `WAWebBizBroadcastNavBarItem`, `WAWebBizBroadcastNewBroadcastFlowRouter`, `WAWebBizBroadcastProAudienceStatusProvider`, `WAWebBizBroadcastProDownloadProgressHost`, `WAWebBizBroadcastProReminderHost`, `WAWebBizBroadcastsChatlistHeaderDropdownItem`, `WAWebBizCatalogPreviewContainer`, `WAWebBizChatAssignmentAiRepliesModal`, `WAWebBizChatAssignmentForMultipleChatsAiRepliesModal`, `WAWebBizChatAssignmentModal`, `WAWebBizCoverPhotoPicker`, `WAWebBizCtwaContext`, `WAWebBizCtwaContextImagePreview`, `WAWebBizCtwaContextLargeImagePreview`, `WAWebBizCtwaContextPreviewIcon`, `WAWebBizCtwaContextSourceButton`, `WAWebBizCtwaContextThumbImage`, `WAWebBizCtwaContextVideoPreview`, `WAWebBizCtwaPreview`, `WAWebBizCtwaThumbnailImage`, `WAWebBizMerchantDetailsEntityTypePopup`, `WAWebBizMultiSelectProductList`, `WAWebBizNativeAdsDrawer`, `WAWebBizNativeAdsLoadingDrawer`, `WAWebBizNativeAdsTaskSession`, `WAWebBizNativeAdsTwoPhaseContainer`, `WAWebBizOpenBookingConfirmationDrawer`, `WAWebBizOpenOrderStatusDrawer`, `WAWebBizOrderExpansionModal`, `WAWebBizOrderPreview`, `WAWebBizProductInfo`, `WAWebBizSendCatalogLinkFlow`, `WAWebBizSendProductButton`, `WAWebBizSendProductLinkFlow`, `WAWebBizSignupConfirmationPopup`, `WAWebBizSuspiciousLabel`, `WAWebBizTemplateButtons`, `WAWebBizTemplateMessageFooter`, `WAWebBizToolsChatlistHeaderDropdownItem`, `WAWebBizToolsNavBarItem`, `WAWebBizTwoColumnLayout`, `WAWebBizVPVDebugOverlay`, `WAWebBizVPVTrackableMessageComponent`, `WAWebBlockBusinessDialogV2`, `WAWebBlockBusinessPopup`, `WAWebBotCommandMutatorComponent`, `WAWebBotCommandSuggestionResult`, `WAWebBotCommandSuggestions`, `WAWebBotConnectorActionCard`, `WAWebBotFeatureNotAvailable`, `WAWebBotFeedbackModal`, `WAWebBotFileCard`, `WAWebBotFileCardLayout`, `WAWebBotInlineImage`, `WAWebBotInvokeUpsellRow`, `WAWebBotLearnMore`, `WAWebBotMarkdownImage`, `WAWebBotNux`, `WAWebBotPluginCarouselChevronBtn`, `WAWebBotPluginCarouselWrapper`, `WAWebBotPluginMsgBubbleMeta`, `WAWebBotPostCard`, `WAWebBotReelsPluginLinkPreview`, `WAWebBotSecureCredentialRequestCard`, `WAWebBotShoppingItemCard`, `WAWebBotSourceReportDialog`, `WAWebBotSourceReportMenu`, `WAWebBotSpaceCard`, `WAWebBotSuggestions`, `WAWebBotSupportMsgBar`, `WAWebBotTaskCard`, `WAWebBroadcastDeliveringLabel`, `WAWebBroadcastDeliveringLabelView`, `WAWebBroadcastInsightsChip`, `WAWebBroadcastMenuDropdown`, `WAWebBroadcastMeta`, `WAWebBroadcastName`, `WAWebBroadcastStatusLabel`, `WAWebBroadcastSubtitle`, `WAWebBubbleAnimationWrapper`, `WAWebBusinessProfileCoverPhoto`, `WAWebBusinessProfileIconSection`, `WAWebCartIcon`, `WAWebCartQuantityControls`, `WAWebCatalogChatlistHeaderDropdownItem`, `WAWebCatalogLoadError`, `WAWebCatalogNuxBanners`, `WAWebCatalogProductRemovedNotice`, `WAWebChannelsChatlistHeaderDropdownItems`, `WAWebChannelsFilterEmptyState`, `WAWebChannelsFilterSearchFooter`, `WAWebChatAssignmentNux`, `WAWebChatCellDebugMenuItems`, `WAWebChatCheckboxWrapper`, `WAWebChatContextMenuItemEditLabel`, `WAWebChatListLeadStageFilter`, `WAWebChatThemeProvider`, `WAWebChatUnblockableContactWrapper`, `WAWebChatlistPageNavigation`, `WAWebChatlistPanelWrapper`, `WAWebChatlistTertiaryPillsRow`, `WAWebCoexEditDeleteAlertModal`, `WAWebCoexSystemMessageModalContent`, `WAWebCometRouterMetaManager`, `WAWebCommentsBubbleContainer`, `WAWebCommerceButton`, `WAWebCommonCartIconMenuBarItem`, `WAWebCommonQuantityControls`, `WAWebComplianceInfo`, `WAWebConsumerAddPixKeyFlow`, `WAWebConsumerMultiSelectBar`, `WAWebConsumerMultiSelectBarOverflowMenu`, `WAWebConsumerPaymentsHomeDrawer`, `WAWebConsumerPromotionsDrawer`, `WAWebConsumerPromotionsSection`, `WAWebConsumerSeeAllTransactionsDrawer`, `WAWebConsumerSharePixContactPicker`, `WAWebConsumerSharePixSentDialog`, `WAWebConsumerTransactionRow`, `WAWebConsumerTransparencyModalDialog`, `WAWebContactFormWrapper`, `WAWebContextMenuManager`, `WAWebConversationDeprecatedLidChatBanner`, `WAWebConversationPanelWrapper`, `WAWebConversationWrapper`, `WAWebCustomerManagerLoadingDrawer`, `WAWebCustomerManagerNavBarItem`, `WAWebCustomerManagerRoot`, `WAWebDOIntroPopup`, `WAWebDashDebugBubbleBadgeSlot`, `WAWebDeleteNewsletterMsgModal`, `WAWebDeleteRevokeMsgFlow`, `WAWebDesktopSharerContext`, `WAWebDesktopUpsellChatlistToastbar`, `WAWebDesktopUpsellQRCodeSlimBanner`, `WAWebDesktopUpsellSearchToastbar`, `WAWebDesktopUpsellWASquareIcon`, `WAWebDevOnlyBadge`, `WAWebDragIconWrapper`, `WAWebDrawerManager`, `WAWebEmailConfirmationModal`, `WAWebEmptyOrgChatCard`, `WAWebEnforcementPolicyDetailsModal`, `WAWebErrorBoundary`, `WAWebErrorBoundaryInstrumented`, `WAWebErrorBoundaryPopup`, `WAWebExternalBetaDrawerButton`, `WAWebFlatListContainer`, `WAWebFloatingMsgVideoPlayerRenderer`, `WAWebForwardedAiBotMessageInfoHeader`, `WAWebForwardedBotFallbackBubble`, `WAWebForwardedNewsletterMessageInfoActionButton`, `WAWebForwardedNewsletterMessageInfoHeader`, `WAWebGalaxyFlowResponseLastMsg`, `WAWebGalaxyFlowsNavBarUtils`, `WAWebGdprRequestOverrideModal`, `WAWebGifProviderLogo`, `WAWebGiphyIcon`, `WAWebGroupAgentConflictPopup`, `WAWebGroupAgentOwnerLabel`, `WAWebGroupAgentSecurityDialog`, `WAWebGroupHistoryBundleInfoContextProvider`, `WAWebGroupIncompatibleDeviceAddPopup`, `WAWebGroupInviteLinkFlow`, `WAWebGroupMembershipFormInviteBubbleActionLazy`, `WAWebGroupMetaAiIncompatibleVersionPopup`, `WAWebHDMediaIconWrapper`, `WAWebHatchApprovalBanner`, `WAWebHatchApprovalReviewEntry`, `WAWebHatchBackgroundApprovalBar`, `WAWebHatchBrowserTaskCard`, `WAWebHatchCvmPinComposerNotice`, `WAWebHatchCvmPinMsgBar`, `WAWebHatchCvmTransferringMsgBar`, `WAWebHatchLoadingDrawer`, `WAWebHeaderBusinessState`, `WAWebHistorySyncComponents`, `WAWebHistorySyncInProgressPopup`, `WAWebHistorySyncNoticeLoading`, `WAWebHistorySyncPausedPopup`, `WAWebImageSlide`, `WAWebImagineQuotedThumbnail`, `WAWebImagineURImage`, `WAWebImagineVideoGenerating`, `WAWebInAppSignupConfirmationHeader`, `WAWebInAppSignupConfirmationHeaderVisual`, `WAWebInAppSignupPromptHeader`, `WAWebInteractiveBloksWidget`, `WAWebInteractiveGalaxyFlowResponseMessage`, `WAWebInteractiveOrderQuotedMessage`, `WAWebInteractiveOrderStatusHeader`, `WAWebIntroPanelV2`, `WAWebKlipyIcon`, `WAWebLabelColorPanel`, `WAWebLabels`, `WAWebLandingFooter`, `WAWebLandingHeader`, `WAWebLazyLoadFailureSignal`, `WAWebLazyLoadLoading`, `WAWebLeadSublistRows`, `WAWebLimitSharingBlockedDueToAIAgent`, `WAWebLimitSharingBlockedDueToAIGroup`, `WAWebLimitSharingDisableConfirmationPopup`, `WAWebLimitSharingDrawer`, `WAWebLimitSharingInvokeBlockedPopup`, `WAWebLinkDeviceAndroidTablet`, `WAWebLinkDeviceApiCmdTooltip`, `WAWebLinkDeviceAppleTouchScreen`, `WAWebLinkDeviceAutoLogoutIFrame`, `WAWebLinkDeviceAutoLogoutToggle`, `WAWebLinkDeviceCodeView`, `WAWebLinkDeviceCommonComponents`, `WAWebLinkDeviceCommonInstructions`, `WAWebLinkDeviceInstructions`, `WAWebLinkDeviceInstructionsList`, `WAWebLinkDeviceMethod`, `WAWebLinkDevicePhoneNumber`, `WAWebLinkDevicePhoneNumberCodeCells`, `WAWebLinkDevicePhoneNumberCodeScreen`, `WAWebLinkDevicePhoneNumberEntryInput`, `WAWebLinkDevicePhoneNumberEntryScreen`, `WAWebLinkDeviceQrcode`, `WAWebLinkDeviceQrcodeLayout`, `WAWebLinkDeviceScreen`, `WAWebLinkDeviceScreenPrimaryButton`, `WAWebLinkDeviceWebRegistration`, `WAWebLoadingNewsletterPreviewModal`, `WAWebLoginPromptFooter`, `WAWebLogoInstagramColorIcon`, `WAWebLogoYoutubeIcon`, `WAWebLottieWrapper`, `WAWebMBSInboxOrderNotice`, `WAWebMacBetaUpsellToastbar`, `WAWebManageAddItemCta`, `WAWebManageAdsDropdownItem`, `WAWebManageAiHandoffButton`, `WAWebMastercardLogoIcon`, `WAWebMeTabFlow`, `WAWebMediaGenerationFailedContent`, `WAWebMediaLinkPreviewContainer`, `WAWebMemberLabelRenderer`, `WAWebMessageAIContentLabel`, `WAWebMessageAlbumWrapper`, `WAWebMessageAlbumWrapperGroupedSticker`, `WAWebMessageAlbumWrapperMenuContent`, `WAWebMessageComponentContext`, `WAWebMessageComponentWrapper`, `WAWebMessageContainer`, `WAWebMessageDebugPlaceholder`, `WAWebMessageDeeperContainer`, `WAWebMessageEditFlow`, `WAWebMessageHoverBarContainer`, `WAWebMessageHoverBarProvider`, `WAWebMessageNewsletterNotification`, `WAWebMessagePaidPartnershipDisclaimerText`, `WAWebMessageStickerLikeBubbleContainer`, `WAWebMessageThumbShadeBottom`, `WAWebMessageViaAdIndicator`, `WAWebMessageWrapper`, `WAWebMetaAICTABanner`, `WAWebMetaAIIcon`, `WAWebMetaAiSubtitle`, `WAWebMetaAiThreadCreatedRenderMsg`, `WAWebMetaAiThreadCreationMenuItem`, `WAWebMetaAiThreadEmojiAvatar`, `WAWebMetaAiThreadHeaderPhotoBadge`, `WAWebMetaBotNavBarItem`, `WAWebMetaOneEntryPoint`, `WAWebModalManagerImplWrapper`, `WAWebMultiStepFormPanel`, `WAWebMusicBubbleContent`, `WAWebMusicBubbleMessage`, `WAWebMusicLoadingRing`, `WAWebMusicLyricsPanel`, `WAWebMusicMarqueeTitle`, `WAWebMusicMessage`, `WAWebMusicMessageArtwork`, `WAWebMusicNewsletterAttribution`, `WAWebMusicSongUnavailableAlert`, `WAWebMusicUnavailableInCountryMessage`, `WAWebMusicVinylCard`, `WAWebNativeAdsExperimentInfoContext`, `WAWebNavigationBar`, `WAWebNewBroadcastHeaderButton`, `WAWebNewChatFlow`, `WAWebNewSubgroupSuggestionFlow`, `WAWebNewsletterAILabelBanner`, `WAWebNewsletterAcceptAdminInviteModal`, `WAWebNewsletterActionButtonWrapper`, `WAWebNewsletterAdminInviteMessageComponent`, `WAWebNewsletterAdminProfileAvatar`, `WAWebNewsletterAdminProfilePicture`, `WAWebNewsletterAdminProfilePicturePlaceholder`, `WAWebNewsletterAdminProfilesBanner`, `WAWebNewsletterChannelAlertsBanner`, `WAWebNewsletterChatHeaderSubtitle`, `WAWebNewsletterChatMenuDropdown`, `WAWebNewsletterChatsMigrationChatListBanner`, `WAWebNewsletterContactsReactionList`, `WAWebNewsletterConversationPanelHeader`, `WAWebNewsletterCreatedMessagePreview`, `WAWebNewsletterDSAModals`, `WAWebNewsletterDSAReportsDrawer`, `WAWebNewsletterDSAReportsFlow`, `WAWebNewsletterDSAReportsRow`, `WAWebNewsletterDeleteDrawer`, `WAWebNewsletterDeleteModal`, `WAWebNewsletterDrawerBodyParagraph`, `WAWebNewsletterErrorPopups`, `WAWebNewsletterFollowerInviteMessageComponent`, `WAWebNewsletterImageWithAction`, `WAWebNewsletterInfoPhoto`, `WAWebNewsletterLearnMoreModal`, `WAWebNewsletterMessageAdminContextCard`, `WAWebNewsletterModalsUtils`, `WAWebNewsletterName`, `WAWebNewsletterNotAvailableModal`, `WAWebNewsletterPinnedMessagesBanner`, `WAWebNewsletterReactionDetailsPane`, `WAWebNewsletterReactionsBubbleContainer`, `WAWebNewsletterRevokeInvitePopup`, `WAWebNewsletterSubscribeButton`, `WAWebNewsletterSubscriberList`, `WAWebNewsletterSuspendedConversationPanelBody`, `WAWebNewsletterSuspendedMessageBar`, `WAWebNewsletterSuspendedMessagePreview`, `WAWebNewsletterWamoSubMessageTypeContextMenu`, `WAWebNewsletterWamoSubMessageTypeContextMenuItem`, `WAWebNewsletterWamoSubMessageTypePopup`, `WAWebNewslettersNavBarItem`, `WAWebNuxCtwaSuggestionBanner`, `WAWebNuxOrderExpansion`, `WAWebOpenBotGroupOpenAddedModal`, `WAWebOpenChatFlow`, `WAWebOpenChatWithStartChatContext`, `WAWebOpenCoexSystemMessageModal`, `WAWebOpenGroupAgentProfile`, `WAWebOrderExpansionNotSupportedPopup`, `WAWebOrdersChatlistHeaderDropdownItem`, `WAWebOrgForwardSectionHeader`, `WAWebOrgIcon`, `WAWebOrgMemberOfText`, `WAWebOrgMemberSearchErrorRow`, `WAWebOrgMemberSearchLoadingRow`, `WAWebOrgMemberTextStatus`, `WAWebOrgNetworkHomeAvatar`, `WAWebOrgNetworkHomeMeTabCard`, `WAWebPaidPartnershipLabelModal`, `WAWebPanelsMenuContainer`, `WAWebPaymentAmount`, `WAWebPaymentAmountDisplay`, `WAWebPaymentBackground`, `WAWebPaymentBoletoLogoIcon`, `WAWebPaymentDetailsPixCodeBubbleHeader`, `WAWebPaymentIcon`, `WAWebPaymentInfo`, `WAWebPaymentLinkComponents`, `WAWebPaymentLinkOrderDetailsHeader`, `WAWebPaymentLinkPreview`, `WAWebPaymentLinkTrustSignalFooter`, `WAWebPaymentMessage`, `WAWebPaymentMessageInvite`, `WAWebPaymentMessagePlaceholder`, `WAWebPaymentNoteMessage`, `WAWebPaymentPayWithRow`, `WAWebPaymentReminderHeader`, `WAWebPaymentReminderHeaderVisual`, `WAWebPaymentRequestBubbleNote`, `WAWebPaymentRequestHeader`, `WAWebPaymentRequestIcon`, `WAWebPaymentSendIcon`, `WAWebPaymentStatus`, `WAWebPaymentType`, `WAWebPaymentVisaLogoIcon`, `WAWebPhoneNumberCaptureFields`, `WAWebPhoneNumberConfirmationModal`, `WAWebPhoneNumberWrapperMutatorComponent`, `WAWebPhotoCaptureCameraPermissionDialogLoader`, `WAWebPinChatAuraUpsellModal`, `WAWebPipCtwaSourceButton`, `WAWebPipManager`, `WAWebPipYoutubeVideoPlayer`, `WAWebPipYoutubeVideoTag`, `WAWebPixLogoIcon`, `WAWebPixSendFlow`, `WAWebPopoverContext`, `WAWebPortalThemeWrapper`, `WAWebPowerAdminHubNavBarItem`, `WAWebProductCatalogCatalogDrawerMenu`, `WAWebProductCatalogCatalogDrawerSection`, `WAWebProductCatalogCatalogLinkDrawer`, `WAWebProductCatalogDetailDrawerMenu`, `WAWebProductCatalogFetchStateTopBar`, `WAWebProductCatalogLinkIcon`, `WAWebProductCatalogLinkText`, `WAWebProductCatalogList`, `WAWebProductCatalogListItem`, `WAWebProductCatalogProductDetailsDrawer`, `WAWebProductCatalogProductDetailsInfo`, `WAWebProductCatalogProductLinkDrawer`, `WAWebProductCatalogProductListDrawer`, `WAWebProductCatalogProductListDrawerHeader`, `WAWebProductCatalogProductMoreInformationDrawer`, `WAWebProductCatalogProductPriceInfoText`, `WAWebProductCatalogProductTile`, `WAWebProductCatalogReportProductChoicePopup`, `WAWebProductCatalogReportProductReasonPopup`, `WAWebProductCatalogSelectableProductItem`, `WAWebProductCollectionCatalogViewDrawer`, `WAWebProductCollectionCollectionContentDrawer`, `WAWebProductCollectionCollectionListItem`, `WAWebProductCollectionCollectionsRejectTranslations`, `WAWebProductCollectionsList`, `WAWebProductDetailsInfoVariants`, `WAWebPttMicrophonePermissionDialogLoader`, `WAWebQRCode`, `WAWebQrCodeWaLogo`, `WAWebQrCodeWithWaLogo`, `WAWebQrRegistrationLink`, `WAWebQrRegistrationScreen`, `WAWebQuotaUpsellBubble`, `WAWebQuotedMsgWrapper`, `WAWebReactionPillsContainer`, `WAWebReactionsBubbleContainer`, `WAWebReactionsBubbleWrapper`, `WAWebReactionsListeners`, `WAWebRegister`, `WAWebRenderEventCreationPreviewIcon`, `WAWebRenderQuarantinedPreviewIcon`, `WAWebRenderSharableEventInvitePreviewIcon`, `WAWebReportNewsletterPopup`, `WAWebReportNewsletterPostPopup`, `WAWebRichResponseContentItemsCarouselFragment`, `WAWebRichResponseFragment`, `WAWebRichResponseMessage`, `WAWebRichResponseTableFragment`, `WAWebRichResponseTableFragmentText`, `WAWebRichResponseTextFragment`, `WAWebRichResponseUnknownFragment`, `WAWebRightClickReactionBarContainer`, `WAWebRootNewGroupFlow`, `WAWebSagaMessageMarker`, `WAWebSagaModal`, `WAWebSagaV1Modal`, `WAWebScreenshotUpload`, `WAWebSearchHighlightTermsContext`, `WAWebSendOrRequestPaymentMessage`, `WAWebSendReactionsTrayContainer`, `WAWebSendReactionsTrayNewsletterContainer`, `WAWebShapeContainer`, `WAWebSharableEventInviteBubbleBody`, `WAWebSharableEventInviteMessageComponent`, `WAWebSharableEventInviteRsvpPill`, `WAWebShortcakeCodeMatching`, `WAWebShortcakePasskeyPrompt`, `WAWebShortcakePasskeyScreen`, `WAWebShortcakeWaitingForPhone`, `WAWebSimplifiedPaymentHeader`, `WAWebSplitMessageLegacyHoverListeners`, `WAWebSplitMessageMenuContent`, `WAWebSplitMessageWrapper`, `WAWebStatusDrawerFlow`, `WAWebStatusProfilePhotoRingWrapper`, `WAWebStickerPackDetailsFlow`, `WAWebStopSyncContactToAddressbookPopup`, `WAWebSuggestionsPanelContainer`, `WAWebSuspiciousConsumerCard`, `WAWebTeeBotGroupTeeAddedModal`, `WAWebTeeChatNotAvailableOnWebBanner`, `WAWebTeeLockBadge`, `WAWebTeeLockNameRow`, `WAWebTenorIcon`, `WAWebTextGroupMentionWrapperMutatorComponent`, `WAWebTextMentionWrapperMutatorComponent`, `WAWebUnifiedResponseCitationRenderers`, `WAWebUnifiedResponseMediaRenderers`, `WAWebUnifiedResponseNodeRenderers`, `WAWebUprMessage`, `WAWebUprPaymentBubble`, `WAWebUseBusinessProfile`, `WAWebUsernameContactField`, `WAWebUsernamePhoneNumberMismatchModal`, `WAWebUsernameRevocationBanner`, `WAWebVideoLinkPreviewContainer`, `WAWebVideoPortalingRoot`, `WAWebWaBrandArrowRightIconWrapper`, `WAWebWaComSignupSmsPhoneNumberInput`, `WAWebWaComSignupSmsRegistrationConfirmation`, `WAWebWindowSizeProvider`, `WAWebWrapperEphemeralInfoButton`, `WAWebWrapperGroupProfilePicture`, `WAWebWrapperListeners`, `WAWebWrapperQuickActionButton`, `WAWebWrapperReactionsQuickActionButton`, `WAWebWrapperSystemBubble`, `WAWebWrapperTailIcon`, `WAWebYoutube`, `WAWebYoutubeVideoPlayerRenderer`, `WDSDialogManager`, `WDSSurfaceProvider`, `WDSTextContainer`, `WDSToastProvider`
