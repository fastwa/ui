import type { RegistryItem } from "shadcn/schema"

/** Complete screens. The build adds every other file of `blocks/<name>` next to the page. */
export const blocks: RegistryItem[] = [
  {
    name: "chat-app",
    type: "registry:block",
    title: "Chat App",
    description:
      "Full messenger layout: nav rail, chat list with filters, conversation and composer.",
    files: [
      {
        path: "blocks/chat-app/page.tsx",
        type: "registry:page",
        target: "app/chat/page.tsx",
      },
    ],
  },
  {
    name: "calls-app",
    type: "registry:block",
    title: "Calls App",
    description:
      "Calls tab with call log + call link, active video call screen with controls and an incoming call card.",
    files: [
      {
        path: "blocks/calls-app/page.tsx",
        type: "registry:page",
        target: "app/calls/page.tsx",
      },
    ],
  },
  {
    name: "status-app",
    type: "registry:block",
    title: "Status App",
    description:
      "Status tab with segmented rings and the full-screen status viewer.",
    files: [
      {
        path: "blocks/status-app/page.tsx",
        type: "registry:page",
        target: "app/status/page.tsx",
      },
    ],
  },
  {
    name: "settings-app",
    type: "registry:block",
    title: "Settings App",
    description:
      "Settings drawer: profile, account, privacy, chats, notifications, help, shortcuts and log out.",
    files: [
      {
        path: "blocks/settings-app/page.tsx",
        type: "registry:page",
        target: "app/settings/page.tsx",
      },
    ],
  },
  {
    name: "communities-app",
    type: "registry:block",
    title: "Communities App",
    description:
      "Communities tab with announcements and groups, and the community home with join.",
    files: [
      {
        path: "blocks/communities-app/page.tsx",
        type: "registry:page",
        target: "app/communities/page.tsx",
      },
    ],
  },
]
