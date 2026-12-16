import type { RegistryItem } from "shadcn/schema"

/**
 * Components people install with `shadcn add @fastwa/<name>`. Paths are relative
 * to `src/registry/fastwa`. The build adds the title and description, from the
 * component's page, and the dependencies, from its imports.
 */
export const ui: RegistryItem[] = [
  {
    name: "button",
    type: "registry:ui",
    files: [{ path: "ui/button.tsx", type: "registry:ui" }],
  },
  {
    name: "action-tile",
    type: "registry:ui",
    files: [{ path: "ui/action-tile.tsx", type: "registry:ui" }],
  },
  {
    name: "avatar",
    type: "registry:ui",
    files: [{ path: "ui/avatar.tsx", type: "registry:ui" }],
  },
  {
    name: "badge",
    type: "registry:ui",
    files: [{ path: "ui/badge.tsx", type: "registry:ui" }],
  },
  {
    name: "chip",
    type: "registry:ui",
    files: [{ path: "ui/chip.tsx", type: "registry:ui" }],
  },
  {
    name: "input",
    type: "registry:ui",
    files: [{ path: "ui/input.tsx", type: "registry:ui" }],
  },
  {
    name: "search-input",
    type: "registry:ui",
    files: [{ path: "ui/search-input.tsx", type: "registry:ui" }],
  },
  {
    name: "tooltip",
    type: "registry:ui",
    files: [{ path: "ui/tooltip.tsx", type: "registry:ui" }],
  },
  {
    name: "dropdown-menu",
    type: "registry:ui",
    files: [{ path: "ui/dropdown-menu.tsx", type: "registry:ui" }],
  },
  {
    name: "dialog",
    type: "registry:ui",
    files: [{ path: "ui/dialog.tsx", type: "registry:ui" }],
  },
  {
    name: "switch",
    type: "registry:ui",
    files: [{ path: "ui/switch.tsx", type: "registry:ui" }],
  },
  {
    name: "checkbox",
    type: "registry:ui",
    files: [{ path: "ui/checkbox.tsx", type: "registry:ui" }],
  },
  {
    name: "spinner",
    type: "registry:ui",
    files: [{ path: "ui/spinner.tsx", type: "registry:ui" }],
  },
  {
    name: "message-status",
    type: "registry:ui",
    files: [{ path: "ui/message-status.tsx", type: "registry:ui" }],
  },
  {
    name: "message-bubble",
    type: "registry:ui",
    files: [{ path: "ui/message-bubble.tsx", type: "registry:ui" }],
  },
  {
    name: "message-notification",
    type: "registry:ui",
    files: [{ path: "ui/message-notification.tsx", type: "registry:ui" }],
  },
  {
    name: "typing-indicator",
    type: "registry:ui",
    files: [{ path: "ui/typing-indicator.tsx", type: "registry:ui" }],
  },
  {
    name: "chat-list",
    type: "registry:ui",
    files: [{ path: "ui/chat-list.tsx", type: "registry:ui" }],
  },
  {
    name: "chat-header",
    type: "registry:ui",
    files: [{ path: "ui/chat-header.tsx", type: "registry:ui" }],
  },
  {
    name: "conversation-panel",
    type: "registry:ui",
    files: [{ path: "ui/conversation-panel.tsx", type: "registry:ui" }],
  },
  {
    name: "composer",
    type: "registry:ui",
    files: [{ path: "ui/composer.tsx", type: "registry:ui" }],
  },
  {
    name: "nav-bar",
    type: "registry:ui",
    files: [{ path: "ui/nav-bar.tsx", type: "registry:ui" }],
  },
  {
    name: "context-menu",
    type: "registry:ui",
    files: [{ path: "ui/context-menu.tsx", type: "registry:ui" }],
  },
  {
    name: "popover",
    type: "registry:ui",
    files: [{ path: "ui/popover.tsx", type: "registry:ui" }],
  },
  {
    name: "kbd",
    type: "registry:ui",
    files: [{ path: "ui/kbd.tsx", type: "registry:ui" }],
  },
  {
    name: "toast",
    type: "registry:ui",
    files: [{ path: "ui/toast.tsx", type: "registry:ui" }],
  },
  {
    name: "tabs",
    type: "registry:ui",
    files: [{ path: "ui/tabs.tsx", type: "registry:ui" }],
  },
  {
    name: "radio-group",
    type: "registry:ui",
    files: [{ path: "ui/radio-group.tsx", type: "registry:ui" }],
  },
  {
    name: "slider",
    type: "registry:ui",
    files: [{ path: "ui/slider.tsx", type: "registry:ui" }],
  },
  {
    name: "progress",
    type: "registry:ui",
    files: [{ path: "ui/progress.tsx", type: "registry:ui" }],
  },
  {
    name: "list",
    type: "registry:ui",
    files: [{ path: "ui/list.tsx", type: "registry:ui" }],
  },
  {
    name: "side-panel",
    type: "registry:ui",
    files: [{ path: "ui/side-panel.tsx", type: "registry:ui" }],
  },
  {
    name: "emoji",
    type: "registry:ui",
    files: [
      { path: "ui/emoji.tsx", type: "registry:ui" },
      {
        path: "public/emoji/40/map.json",
        type: "registry:file",
        target: "public/emoji/40/map.json",
      },
    ],
  },
  {
    name: "emoji-picker",
    type: "registry:ui",
    files: [
      { path: "ui/emoji-picker.tsx", type: "registry:ui" },
      { path: "ui/emoji-order.ts", type: "registry:ui" },
    ],
  },
  {
    name: "sticker-picker",
    type: "registry:ui",
    files: [{ path: "ui/sticker-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "gif-picker",
    type: "registry:ui",
    files: [{ path: "ui/gif-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "expression-picker",
    type: "registry:ui",
    files: [{ path: "ui/expression-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "reaction-picker",
    type: "registry:ui",
    files: [{ path: "ui/reaction-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "empty-state",
    type: "registry:ui",
    files: [{ path: "ui/empty-state.tsx", type: "registry:ui" }],
  },
  {
    name: "app-screens",
    type: "registry:ui",
    files: [{ path: "ui/app-screens.tsx", type: "registry:ui" }],
  },
  {
    name: "date-picker",
    type: "registry:ui",
    files: [{ path: "ui/date-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "chat-theme",
    type: "registry:ui",
    files: [{ path: "ui/chat-theme.tsx", type: "registry:ui" }],
  },
  {
    name: "voice-message",
    type: "registry:ui",
    files: [{ path: "ui/voice-message.tsx", type: "registry:ui" }],
  },
  {
    name: "audio-composer",
    type: "registry:ui",
    files: [{ path: "ui/audio-composer.tsx", type: "registry:ui" }],
  },
  {
    name: "message-attachments",
    type: "registry:ui",
    files: [{ path: "ui/message-attachments.tsx", type: "registry:ui" }],
  },
  {
    name: "media-viewer",
    type: "registry:ui",
    files: [{ path: "ui/media-viewer.tsx", type: "registry:ui" }],
  },
  {
    name: "attach-menu",
    type: "registry:ui",
    files: [{ path: "ui/attach-menu.tsx", type: "registry:ui" }],
  },
  {
    name: "reply-preview",
    type: "registry:ui",
    files: [{ path: "ui/reply-preview.tsx", type: "registry:ui" }],
  },
  {
    name: "scroll-to-bottom",
    type: "registry:ui",
    files: [{ path: "ui/scroll-to-bottom.tsx", type: "registry:ui" }],
  },
  {
    name: "alert",
    type: "registry:ui",
    files: [{ path: "ui/alert.tsx", type: "registry:ui" }],
  },
  {
    name: "call",
    type: "registry:ui",
    files: [{ path: "ui/call.tsx", type: "registry:ui" }],
  },
  {
    name: "status",
    type: "registry:ui",
    files: [{ path: "ui/status.tsx", type: "registry:ui" }],
  },
  {
    name: "dialpad",
    type: "registry:ui",
    files: [{ path: "ui/dialpad.tsx", type: "registry:ui" }],
  },
  {
    name: "contact-picker",
    type: "registry:ui",
    files: [{ path: "ui/contact-picker.tsx", type: "registry:ui" }],
  },
  {
    name: "media-composer",
    type: "registry:ui",
    files: [
      { path: "ui/media-composer.tsx", type: "registry:ui" },
      { path: "ui/media-editor.tsx", type: "registry:ui" },
    ],
  },
  {
    name: "message-media",
    type: "registry:ui",
    files: [{ path: "ui/message-media.tsx", type: "registry:ui" }],
  },
  {
    name: "channel",
    type: "registry:ui",
    files: [{ path: "ui/channel.tsx", type: "registry:ui" }],
  },
  {
    name: "poll-composer",
    type: "registry:ui",
    files: [{ path: "ui/poll-composer.tsx", type: "registry:ui" }],
  },
  {
    name: "message-info-drawer",
    type: "registry:ui",
    files: [{ path: "ui/message-info-drawer.tsx", type: "registry:ui" }],
  },
  {
    name: "shortcuts-dialog",
    type: "registry:ui",
    files: [{ path: "ui/shortcuts-dialog.tsx", type: "registry:ui" }],
  },
  {
    name: "chat-search-drawer",
    type: "registry:ui",
    files: [{ path: "ui/chat-search-drawer.tsx", type: "registry:ui" }],
  },
  {
    name: "chat-extras",
    type: "registry:ui",
    files: [{ path: "ui/chat-extras.tsx", type: "registry:ui" }],
  },
  {
    name: "interactive-message",
    type: "registry:ui",
    files: [{ path: "ui/interactive-message.tsx", type: "registry:ui" }],
  },
  {
    name: "commerce",
    type: "registry:ui",
    files: [{ path: "ui/commerce.tsx", type: "registry:ui" }],
  },
  {
    name: "flow",
    type: "registry:ui",
    files: [{ path: "ui/flow.tsx", type: "registry:ui" }],
  },
  {
    name: "pdf-viewer",
    type: "registry:ui",
    files: [{ path: "ui/pdf-viewer.tsx", type: "registry:ui" }],
  },
  {
    name: "link-device",
    type: "registry:ui",
    files: [{ path: "ui/link-device.tsx", type: "registry:ui" }],
  },
  {
    name: "ai-message",
    type: "registry:ui",
    files: [{ path: "ui/ai-message.tsx", type: "registry:ui" }],
  },
  {
    name: "music-message",
    type: "registry:ui",
    files: [{ path: "ui/music-message.tsx", type: "registry:ui" }],
  },
  {
    name: "camera-capture",
    type: "registry:ui",
    files: [{ path: "ui/camera-capture.tsx", type: "registry:ui" }],
  },
]
