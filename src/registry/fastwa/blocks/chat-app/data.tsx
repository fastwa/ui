"use client"

import { type ListMsgSection } from "@/registry/fastwa/ui/interactive-message"
import { type AvatarColor } from "@/registry/fastwa/ui/avatar"
import { type Gif } from "@/registry/fastwa/ui/gif-picker"
import { type PollOption } from "@/registry/fastwa/ui/message-attachments"
import {
  type MessageStatusValue,
  type SendFailReason,
} from "@/registry/fastwa/ui/message-status"
import { type StickerPack } from "@/registry/fastwa/ui/sticker-picker"

export type Chat = {
  /** Group that belongs to a community. */
  community?: string
  id: string
  name: string
  avatar?: string
  time: string
  preview: string
  /** Last item is a message you scheduled. */
  scheduled?: boolean
  previewStatus?: MessageStatusValue
  unread?: number
  muted?: boolean
  pinned?: boolean
  typing?: boolean
  group?: boolean
  /** Status updates posted by this contact (draws the chat-list ring). */
  status?: { total: number; seen: number }
  /** Call shortcut shown in the row (ongoing group call, missed call). */
  call?: { kind: "join" | "callback" | "accept"; video?: boolean }
  archived?: boolean
  /** Last activity is a reaction to a photo. */
  reactedTo?: { src?: string }
  blocked?: boolean
  locked?: boolean
  /** Replaces the composer: announcement group, left group, suspended group. */
  sendBlocked?: "admins" | "left" | "suspended"
}

export type Message = {
  id: string
  from: "me" | string
  time: string
  status?: MessageStatusValue
  quote?: { author: string; text: string }
  reactions?: string[]
  edited?: boolean
  /** Kept in a disappearing-messages chat. */
  kept?: boolean
  disappearing?: boolean
  /** ms timestamp for messages sent this session (edit window). */
  sentAt?: number
  /** Error icon copy for failed sends. */
  failReason?: SendFailReason
  /** Deleted for everyone: renders DeletedMessage. */
  revoked?: boolean
  starred?: boolean
} & (
  | { kind: "text"; text: string }
  | {
      kind: "voice"
      duration: number
      audio?: boolean
      mediaState?: "download" | "upload"
    }
  | {
      kind: "document"
      name: string
      size: string
      pages?: number
      quarantined?: boolean
      issue?: "missing" | "harmful" | "unsupported" | "changed" | "pdf"
    }
  | {
      kind: "link"
      text: string
      url: string
      title: string
      description: string
      video?: boolean
      event?: boolean
    }
  | {
      kind: "poll"
      question: string
      options: PollOption[]
      selected: string[]
    }
  | {
      kind: "call"
      direction: "missed" | "incoming" | "outgoing"
      video?: boolean
      joined?: number
      group?: boolean
      unanswered?: boolean
    }
  | { kind: "sticker"; src: string }
  | {
      kind: "image"
      src: string
      caption?: string
      hd?: boolean
      gif?: boolean
    }
  | { kind: "album"; images: { id: string; src: string }[] }
  | {
      kind: "event"
      title: string
      date: string
      location?: string
      call?: "voice" | "video"
      canceled?: boolean
    }
  | { kind: "invite"; group: string; expired?: boolean }
  | { kind: "contact"; name: string }
  | {
      kind: "viewOnce"
      media: "photo" | "video" | "voice"
      opened?: boolean
      expired?: boolean
    }
  | { kind: "liveLocation" }
  | { kind: "unsupported" }
  /** Quick replies, list or coupon sent by a business / bot. */
  | {
      kind: "interactive"
      title?: string
      text: string
      footer?: string
      replies?: string[]
      url?: { label: string; href: string }
      code?: string
      list?: { label: string; sections: ListMsgSection[] }
    }
  | {
      kind: "order"
      orderId: string
      item: string
      total: string
      code: string
      text: string
    }
  | { kind: "flow"; text: string; cta: string }
  | {
      kind: "flowResponse"
      flowId: string
      title: string
      answers: { label: string; value: string }[]
    }
)

export const initialChats: Chat[] = [
  {
    id: "1",
    name: "Product Team",
    group: true,
    time: "10:42",
    preview: "Ana: just pushed the new prototype 🚀",
    unread: 3,
    pinned: true,
  },
  {
    id: "2",
    name: "Marina Costa",
    time: "10:15",
    preview: "Deal, I'll send it over first thing tomorrow",
    previewStatus: "read",
    pinned: true,
    status: { total: 1, seen: 0 },
  },
  {
    id: "3",
    name: "Lucas Almeida",
    time: "09:58",
    preview: "",
    typing: true,
    unread: 1,
  },
  {
    id: "4",
    name: "Fastwa Support",
    time: "Yesterday",
    preview: "Your ticket #4821 has been resolved",
    muted: true,
    unread: 12,
  },
  {
    id: "5",
    name: "Family",
    group: true,
    community: "Souza Family",
    sendBlocked: "admins",
    time: "Yesterday",
    preview: "Ongoing voice call \u2022 Dad, Mom",
    muted: true,
    call: { kind: "join" },
  },
  {
    id: "6",
    name: "Rafael Souza",
    time: "Tuesday",
    preview: "Reacted 👍 to:",
    reactedTo: {
      src: svgData('<rect width="100%" height="100%" fill="#5e47de"/>', 40, 40),
    },
    status: { total: 2, seen: 2 },
  },
  {
    id: "7",
    name: "Beatriz Lima",
    time: "Monday",
    preview: "Missed video call",
    call: { kind: "callback", video: true },
  },
  {
    id: "8",
    name: "Carla Mendes",
    time: "Scheduled",
    preview: "You scheduled a message",
    scheduled: true,
  },
  {
    id: "9",
    name: "Unmissable Deals",
    group: true,
    time: "Sunday",
    preview: "Added by non-contact",
  },
  {
    id: "10",
    name: "Raffle Group",
    group: true,
    sendBlocked: "suspended",
    time: "12/03",
    preview: "This group is no longer available",
  },
  {
    id: "12",
    name: "Class of 2015",
    group: true,
    sendBlocked: "left",
    time: "11/03",
    preview: "You left",
  },
  {
    id: "11",
    name: "Journal",
    time: "Yesterday",
    preview: "See you Thursday!",
    locked: true,
  },
]

export const initialMessages: Message[] = [
  { id: "m0", kind: "call", from: "Ana", direction: "missed", time: "09:12" },
  {
    id: "m0b",
    kind: "call",
    from: "Pedro",
    direction: "incoming",
    video: true,
    joined: 3,
    time: "09:20",
  },
  {
    id: "m0c",
    kind: "call",
    from: "Carla",
    direction: "missed",
    group: true,
    time: "09:31",
  },
  {
    id: "m0d",
    kind: "call",
    from: "me",
    direction: "outgoing",
    unanswered: true,
    time: "09:35",
    status: "read",
  },
  {
    id: "m1",
    kind: "text",
    from: "Ana",
    text: "Hey all, the new chat list prototype is live",
    time: "10:31",
  },
  {
    id: "m1b",
    kind: "link",
    from: "Ana",
    text: "https://fastwa.dev/prototype",
    url: "https://fastwa.dev/prototype",
    title: "Fastwa — Chat list prototype",
    description: "Hover, selection and filter states for the new list.",
    time: "10:31",
  },
  {
    id: "m2",
    kind: "document",
    from: "Pedro",
    name: "Spec-v3.pdf",
    size: "1.2 MB",
    pages: 14,
    time: "10:33",
  },
  { id: "m2e", kind: "text", from: "Pedro", text: "🔥🚀", time: "10:34" },
  {
    id: "m3",
    kind: "text",
    from: "me",
    text: "Looks really good! I just think the spacing between the avatar and the name is a bit too big",
    time: "10:35",
    status: "read",
    reactions: ["❤️", "👍"],
  },
  {
    id: "m4",
    kind: "text",
    from: "Pedro",
    text: "Agreed, 12px should do it",
    time: "10:38",
    quote: {
      author: "You",
      text: "I just think the spacing between the avatar and the name is a bit too big",
    },
  },
  {
    id: "m4b",
    kind: "text",
    from: "Ana",
    text: "Already fixed my part 👍",
    time: "10:38",
    quote: { author: "Pedro", text: "Payment message • Amount unavailable" },
  },
  {
    id: "m4s",
    kind: "text",
    from: "Ana",
    text: "Watched the series finale last night: ||the villain was the brother|| 😱",
    time: "10:38",
  },
  {
    id: "m4l",
    kind: "text",
    from: "Carla",
    time: "10:38",
    text: "Summary of yesterday's meeting:\n1. The chat list gets filters by custom list.\n2. The composer now accepts drag-and-drop files.\n3. Call bubbles show how many people joined.\n4. Per-chat themes move to the next cycle.\n5. Review accessibility of the context menus.\n6. Measure how long the sticker picker takes to open.\n7. Document the new tokens in the README.\n8. Schedule the next review for Friday.",
  },
  {
    id: "m5s",
    kind: "sticker",
    from: "Pedro",
    src: emojiSticker("🥳", "#d1c4ff"),
    time: "10:39",
  },
  {
    id: "m5q",
    kind: "document",
    from: "Carla",
    name: "invoice-2024.zip",
    size: "2.1 MB",
    quarantined: true,
    time: "10:39",
  },
  { id: "m5", kind: "voice", from: "Pedro", duration: 23, time: "10:39" },
  {
    id: "m5b",
    kind: "voice",
    from: "Pedro",
    duration: 41,
    time: "10:39",
    mediaState: "download",
  },
  {
    id: "m5c",
    kind: "voice",
    from: "Ana",
    duration: 95,
    time: "10:40",
    audio: true,
  },
  {
    id: "m5d",
    kind: "link",
    from: "Carla",
    text: "https://fastwа.dev/login",
    url: "https://xn--fastw-6ve.dev/login",
    title: "fastwа.dev",
    description: "Link preview",
    time: "10:40",
  },
  {
    id: "m5e",
    kind: "link",
    from: "Ana",
    text: "https://video.example.com/watch/demo",
    url: "https://video.example.com/watch/demo",
    title: "Prototype demo",
    description: "video.example.com",
    video: true,
    time: "10:40",
  },
  {
    id: "m6",
    kind: "poll",
    from: "me",
    question: "Which spacing?",
    time: "10:40",
    status: "read",
    selected: ["b"],
    options: [
      { id: "a", label: "8px", votes: 1 },
      { id: "b", label: "12px", votes: 3 },
      { id: "c", label: "16px", votes: 0 },
    ],
  },
  {
    id: "m6b",
    kind: "event",
    from: "Ana",
    title: "Sprint review",
    date: "Fri, 15:00 – 16:00",
    location: "Room 3 / Google Meet",
    time: "10:40",
  },
  {
    id: "x6c",
    kind: "event",
    from: "me",
    title: "Cycle retro",
    date: "Mon, 10:00 – 10:30",
    call: "video",
    time: "10:40",
    status: "read",
  },
  {
    id: "x6d",
    kind: "event",
    from: "Pedro",
    title: "Happy hour",
    date: "Thu, 18:00",
    location: "Joe's Bar",
    canceled: true,
    time: "10:40",
  },
  {
    id: "x6e",
    kind: "invite",
    from: "Carla",
    group: "Design System",
    time: "10:41",
  },
  {
    id: "x6f",
    kind: "invite",
    from: "Carla",
    group: "Hackathon 2025",
    expired: true,
    time: "10:41",
  },
  {
    id: "x6g",
    kind: "contact",
    from: "Pedro",
    name: "Juliana Prado",
    time: "10:41",
  },
  {
    id: "x6h2",
    kind: "contact",
    from: "Pedro",
    name: "Juliana Prado and 2 other contacts",
    time: "10:41",
  },
  {
    id: "x6h3",
    kind: "link",
    from: "Ana",
    text: "You in? https://fastwa.dev/e/barbecue",
    url: "https://fastwa.dev/e/barbecue",
    title: "Saturday barbecue",
    description: "Event",
    event: true,
    time: "10:41",
  },
  { id: "x6h", kind: "viewOnce", from: "Ana", media: "video", time: "10:41" },
  {
    id: "x6h1",
    kind: "viewOnce",
    from: "me",
    media: "photo",
    opened: true,
    time: "10:41",
    status: "read",
  },
  { id: "x6i", kind: "liveLocation", from: "Pedro", time: "10:41" },
  { id: "x6j", kind: "unsupported", from: "Carla", time: "10:41" },
  {
    id: "x6k",
    kind: "text",
    from: "me",
    text: "I kept this one so it won't disappear 🙂",
    kept: true,
    disappearing: false,
    time: "10:41",
    status: "read",
  },
  {
    id: "x6l",
    kind: "text",
    from: "me",
    text: "This message wasn't sent",
    time: "10:42",
    status: "error",
    edited: true,
    failReason: "edit",
  },
  {
    id: "x6n",
    kind: "document",
    from: "Pedro",
    name: "Contract-2023.pdf",
    size: "1.2 MB",
    issue: "missing",
    time: "10:42",
  },
  {
    id: "x6o",
    kind: "document",
    from: "Carla",
    name: "installer.exe",
    size: "3.4 MB",
    issue: "harmful",
    time: "10:42",
  },
  {
    id: "x6p",
    kind: "document",
    from: "Ana",
    name: "export.wabak",
    size: "220 kB",
    issue: "unsupported",
    time: "10:42",
  },
  {
    id: "x6r",
    kind: "document",
    from: "Ana",
    name: "Briefing.pdf",
    size: "2.1 MB",
    pages: 12,
    issue: "pdf",
    time: "10:42",
  },
  {
    id: "x6q",
    kind: "document",
    from: "me",
    name: "Spreadsheet-final.xlsx",
    size: "96 kB",
    issue: "changed",
    status: "error",
    failReason: "media",
    time: "10:42",
  },
  {
    id: "x6m",
    kind: "text",
    from: "Ana",
    text: "This one disappears in 24 hours ⏳",
    disappearing: true,
    time: "10:42",
  },
  {
    id: "m6c",
    kind: "album",
    from: "Pedro",
    time: "10:40",
    images: [
      "#1daa61",
      "#5e47de",
      "#d42a66",
      "#027eb5",
      "#c4532d",
      "#9d6c2c",
    ].map((c, i) => ({
      id: `al${i}`,
      src: svgData(
        `<rect width="100%" height="100%" fill="${c}"/><circle cx="80" cy="64" r="22" fill="white" opacity=".5"/><path d="M0 160 60 96l40 40 20-20 40 44Z" fill="white" opacity=".35"/>`
      ),
    })),
  },
  {
    id: "i1",
    kind: "interactive",
    from: "Studio Bot",
    title: "Design review",
    text: "The review starts at 3 PM. Will you join?",
    footer: "Reply with one option",
    replies: ["I'll be there", "Can't make it"],
    time: "10:41",
  },
  {
    id: "i2",
    kind: "interactive",
    from: "Studio Bot",
    text: "What should we cover first?",
    time: "10:41",
    list: {
      label: "Choose a topic",
      sections: [
        {
          title: "Interface",
          rows: [
            {
              id: "list",
              title: "Chat list",
              description: "Spacing and filters",
            },
            { id: "composer", title: "Composer", description: "Drag and drop" },
          ],
        },
        { title: "Other", rows: [{ id: "qa", title: "Open questions" }] },
      ],
    },
  },
  {
    id: "i3",
    kind: "interactive",
    from: "Studio Bot",
    text: "Here is your pass for the design meetup.",
    code: "MEETUP-42",
    url: { label: "Visit website", href: "https://example.com" },
    time: "10:41",
  },
  {
    id: "i4",
    kind: "order",
    from: "Studio Bot",
    orderId: "4XK92",
    item: "Meetup T-shirt",
    total: "$25.00",
    code: "00020126pix-example",
    text: "Your order is ready for payment.",
    time: "10:41",
  },
  {
    id: "i5",
    kind: "flow",
    from: "Studio Bot",
    text: "Tell us how you will attend.",
    cta: "Register",
    time: "10:41",
  },
  {
    id: "m7",
    kind: "text",
    from: "me",
    text: "Fixed ✅",
    time: "10:41",
    status: "delivered",
  },
]

/** Group members: one WDS avatar colour drives both the photo placeholder and the author name. */
export const authorAvatar: Record<string, AvatarColor> = {
  Ana: "pink",
  Pedro: "cobalt",
}

export const authorColors: Record<string, string> = {
  Ana: "text-wa-avatar-pink-foreground",
  Pedro: "text-wa-avatar-cobalt-foreground",
}

export function svgData(body: string, w = 160, h = 160) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`
  )}`
}

/** The composer's emoji/sticker toggle: the floating panel centers over it. */
export const expressionsAnchor = () =>
  document.querySelector("[data-expressions-toggle]")

export function emojiSticker(emoji: string, bg: string) {
  return svgData(
    `<circle cx="80" cy="80" r="74" fill="${bg}" stroke="white" stroke-width="8"/><text x="80" y="104" font-size="72" text-anchor="middle" font-family="Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji">${emoji}</text>`
  )
}

export const stickerPacks: StickerPack[] = [
  {
    id: "faces",
    name: "Reactions",
    stickers: [
      ["😂", "#ffd279", "laughing"],
      ["😍", "#ffabc7", "love"],
      ["😎", "#93d7f5", "cool"],
      ["🥳", "#d1c4ff", "party"],
      ["😴", "#cbf2ee", "sleepy"],
      ["🤯", "#fdc1ad", "mind blown"],
      ["👍", "#acfcac", "ok"],
      ["🙏", "#fff0d4", "thanks"],
    ].map(([e, c, l], i) => ({
      id: `f${i}`,
      src: emojiSticker(e, c),
      label: l,
      emojis: [e],
    })),
  },
  {
    id: "animals",
    name: "Animals",
    stickers: [
      ["🐶", "#f4ded1"],
      ["🐱", "#ffe4af"],
      ["🦊", "#fee2d8"],
      ["🐼", "#eeeeee"],
      ["🐸", "#d9fdd3"],
      ["🦄", "#e8e0ff"],
    ].map(([e, c], i) => ({
      id: `a${i}`,
      src: emojiSticker(e, c),
      label: e,
      emojis: [e],
    })),
  },
]

export const demoGifs: Gif[] = [
  ["#1daa61", 200, 150, "Yay"],
  ["#5e47de", 200, 260, "Wow"],
  ["#d42a66", 200, 200, "Love"],
  ["#0063cb", 200, 140, "Ok"],
  ["#c4532d", 200, 230, "Haha"],
  ["#027eb5", 200, 170, "Bye"],
].map(([c, w, h, t], i) => ({
  id: `g${i}`,
  width: w as number,
  height: h as number,
  label: t as string,
  src: svgData(
    `<rect width="100%" height="100%" fill="${c}"/><text x="50%" y="55%" font-size="34" font-weight="700" fill="white" text-anchor="middle" font-family="Segoe UI,Arial">${t}</text>`,
    w as number,
    h as number
  ),
}))

export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never

export type NewMessage = DistributiveOmit<
  Message,
  "id" | "from" | "time" | "status"
>

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
}

export function now() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

/** Edits are allowed for 15 minutes after sending. */
export const editWindowPassed = (sentAt: number) =>
  Date.now() - sentAt > 15 * 60_000

export function previewOf(m: Message) {
  switch (m.kind) {
    case "text":
    case "link":
      return m.text
    case "voice":
      return "🎤 Voice message"
    case "document":
      return `📄 ${m.name}`
    case "poll":
      return `📊 ${m.question}`
    case "sticker":
      return "Sticker"
    case "image":
      return "📷 Photo"
    case "call":
      return "Call"
    case "album":
      return `📷 ${m.images.length} photos`
    case "event":
      return `📅 ${m.title}`
    case "invite":
      return "WhatsApp group invite"
    case "contact":
      return `👤 ${m.name}`
    case "viewOnce":
      return m.media === "photo"
        ? "View once photo"
        : m.media === "video"
          ? "View once video"
          : "View once voice message"
    case "liveLocation":
      return "Live location"
    case "unsupported":
      return "Message"
    case "interactive":
    case "order":
    case "flow":
      return m.text
    case "flowResponse":
      return m.title
  }
}
