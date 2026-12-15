"use client"

import * as React from "react"
import {
  BellOff,
  Ban,
  Sparkles,
  UserRoundPen,
  LockKeyhole,
  CircleMinus,
  CircleX,
  SquareCheck,
  ShoppingCart,
  CalendarDays,
  Send,
  BadgeCheck,
  Link2,
  Play,
  MessagesSquare,
  UserRound,
  Globe,
  Timer,
  Bookmark,
  WifiOff,
  Smartphone,
  RefreshCw,
  Download,
  Languages,
  Building2,
  Tag,
  UserX,
  ListMinus,
  AtSign,
  Flag,
  Heart,
  ArrowLeft,
  ShieldAlert,
  Check,
  Palette,
  Pencil,
  ChevronDown,
  Plus,
  X,
  Eraser,
  LogOut,
  FileDown,
  Package,
  CalendarClock,
  ListPlus,
  CheckCheck,
  CircleDashed,
  Copy,
  EllipsisVertical,
  Forward,
  Info,
  Keyboard,
  ListFilter,
  UserPlus,
  MessageCircle,
  MessageSquarePlus,
  Phone,
  Pin,
  Reply,
  Search,
  Settings,
  Smile,
  Star,
  ThumbsDown,
  Trash2,
  Users,
  Video,
  MapPin,
  Paperclip,
  MessageSquareText,
  Lock,
  Settings2,
  ShieldCheck,
} from "lucide-react"

import { Alert, AlertContent, AlertDescription, AlertTitle } from "@/registry/fastwa/ui/alert"
import { AttachMenu } from "@/registry/fastwa/ui/attach-menu"
import { AudioRecorder } from "@/registry/fastwa/ui/audio-recorder"
import { Avatar, AvatarFallback, AvatarGroupIcon, AvatarImage, getAvatarColor, type AvatarColor } from "@/registry/fastwa/ui/avatar"
import { StatusRing } from "@/registry/fastwa/ui/status"
import { Badge } from "@/registry/fastwa/ui/badge"
import { Button } from "@/registry/fastwa/ui/button"
import { CallMessage } from "@/registry/fastwa/ui/call"
import { MessageMenuTrigger, PinnedMessageBar, MentionSuggestions } from "@/registry/fastwa/ui/chat-extras"
import {
  ChatHeader,
  ChatHeaderActions,
  ChatHeaderInfo,
  ChatHeaderSubtitle,
  ChatHeaderTitle,
  PanelTitle,
} from "@/registry/fastwa/ui/chat-header"
import {
  ChatList,
  ChatListItem,
  ChatListItemActions,
  ChatListItemCallAction,
  ChatListItemCallPreview,
  ChatListItemAvatar,
  ChatListItemBody,
  ChatListItemPreview,
  ChatListItemRow,
  ChatListItemTime,
  ChatListItemTitle,
} from "@/registry/fastwa/ui/chat-list"
import { ChatEmpty, ChatMessages, ChatPanel } from "@/registry/fastwa/ui/chat-panel"
import { ChatThemeSwatch, ChatThemeDrawer, chatThemeStyle, DEFAULT_CHAT_THEME, type ChatThemeValue } from "@/registry/fastwa/ui/chat-theme"
import { ChipGroup, ChipGroupItem } from "@/registry/fastwa/ui/chip"
import { Composer, ComposerNotice } from "@/registry/fastwa/ui/composer"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { DatePicker } from "@/registry/fastwa/ui/date-picker"
import { EmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import { ExpressionPanel } from "@/registry/fastwa/ui/expression-panel"
import { GifPicker, type Gif } from "@/registry/fastwa/ui/gif-picker"
import { ActionTile } from "@/registry/fastwa/ui/action-tile"
import { List, ListItem, ListItemContent, ListItemDescription, ListItemIcon, ListItemTitle, ListItemTrailing } from "@/registry/fastwa/ui/list"
import { COPY_LINK_TOAST, ContactMessage, ContactMessageAction, DeletedMessage, DocumentMessage, LinkSafetyContent, GroupInviteMessage, LinkPreview, MessageLink, PollMessage, type PollOption } from "@/registry/fastwa/ui/message-attachments"
import {
  MessageAuthor,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageGroup,
  MessageMedia,
  MessageQuote,
  MessageReactions,
} from "@/registry/fastwa/ui/message-bubble"
import { EmojiMessage, emojiOnly, MessageMeta, ReadMore, Spoiler } from "@/registry/fastwa/ui/message-bubble"
import { MessageStatus, type MessageStatusValue, type SendFailReason } from "@/registry/fastwa/ui/message-status"
import { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger } from "@/registry/fastwa/ui/popover"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { EmptyState } from "@/registry/fastwa/ui/empty-state"
import { Input } from "@/registry/fastwa/ui/input"
import { NavRail, NavRailGroup, NavRailItem, NavRailSeparator } from "@/registry/fastwa/ui/nav-rail"
import { ReactionDetails, ReactionPicker } from "@/registry/fastwa/ui/reaction-picker"
import { ReplyPreview } from "@/registry/fastwa/ui/reply-preview"
import { ScrollToBottom } from "@/registry/fastwa/ui/scroll-to-bottom"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { SidePanel, SidePanelBody, SidePanelHeader, SidePanelProfile, SidePanelSection } from "@/registry/fastwa/ui/side-panel"
import { StickerMessage, StickerPicker, type StickerPack } from "@/registry/fastwa/ui/sticker-picker"
import { Switch } from "@/registry/fastwa/ui/switch"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { DateDivider, GroupContextCard, SystemMessage } from "@/registry/fastwa/ui/system-message"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"
import { TooltipProvider } from "@/registry/fastwa/ui/tooltip"
import { TypingIndicator, TypingText } from "@/registry/fastwa/ui/typing-indicator"
import { VoiceMessage } from "@/registry/fastwa/ui/voice-message"
import { EmojiSpriteProvider, EmojiText } from "@/registry/fastwa/ui/emoji"
import { ChatSearch, type SearchHit } from "@/registry/fastwa/ui/chat-search"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fastwa/ui/tabs"
import { MediaGalleryEmpty, PipPlayer } from "@/registry/fastwa/ui/media-viewer"
import { ContactPicker, PhoneNumberField, UnknownContactRow, COUNTRIES, type PhoneLookup } from "@/registry/fastwa/ui/contact-picker"
import { MediaComposer, type ComposerMedia } from "@/registry/fastwa/ui/media-composer"
import { MessageInfo, MessageInfoItem, MessageInfoPreview, MessageInfoSection, MessageInfoTime } from "@/registry/fastwa/ui/message-info"
import { AlbumMessage, EventMessage, ViewOnceMessage, MISSING_MEDIA } from "@/registry/fastwa/ui/message-media"
import { PollComposer } from "@/registry/fastwa/ui/poll-composer"
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"

type Chat = {
  /** Group that belongs to a community. */
  community?: string
  id: string
  name: string
  avatar?: string
  time: string
  preview: string
  /** Last item is a message you scheduled (WAWebScheduledChatPreview). */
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
  /** Last activity is a reaction to a photo (WAWebReactionCellDetailThumb). */
  reactedTo?: { src?: string }
  blocked?: boolean
  locked?: boolean
  /** Replaces the composer: announcement group, left group, suspended group. */
  sendBlocked?: "admins" | "left" | "suspended"
}

type Message = {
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
  /** Error icon copy for failed sends (WAWebMsgSendFailIcon). */
  failReason?: SendFailReason
  /** Deleted for everyone: renders DeletedMessage. */
  revoked?: boolean
} & (
  | { kind: "text"; text: string }
  | { kind: "voice"; duration: number; audio?: boolean; mediaState?: "download" | "upload" }
  | { kind: "document"; name: string; size: string; pages?: number; quarantined?: boolean; issue?: "missing" | "harmful" | "unsupported" | "changed" | "pdf" }
  | { kind: "link"; text: string; url: string; title: string; description: string; video?: boolean; event?: boolean }
  | { kind: "poll"; question: string; options: PollOption[]; selected: string[] }
  | { kind: "call"; direction: "missed" | "incoming" | "outgoing"; video?: boolean; joined?: number; group?: boolean; unanswered?: boolean }
  | { kind: "sticker"; src: string }
  | { kind: "image"; src: string; caption?: string; hd?: boolean; gif?: boolean }
  | { kind: "album"; images: { id: string; src: string }[] }
  | { kind: "event"; title: string; date: string; location?: string; call?: "voice" | "video"; canceled?: boolean }
  | { kind: "invite"; group: string; expired?: boolean }
  | { kind: "contact"; name: string }
  | { kind: "viewOnce"; media: "photo" | "video" | "voice"; expired?: boolean }
  | { kind: "liveLocation" }
  | { kind: "unsupported" }
)

const initialChats: Chat[] = [
  { id: "1", name: "Product Team", group: true, time: "10:42", preview: "Ana: just pushed the new prototype 🚀", unread: 3, pinned: true },
  { id: "2", name: "Marina Costa", time: "10:15", preview: "Deal, I'll send it over first thing tomorrow", previewStatus: "read", pinned: true, status: { total: 1, seen: 0 } },
  { id: "3", name: "Lucas Almeida", time: "09:58", preview: "", typing: true, unread: 1 },
  { id: "4", name: "Fastwa Support", time: "Yesterday", preview: "Your ticket #4821 has been resolved", muted: true, unread: 12 },
  { id: "5", name: "Family", group: true, community: "Souza Family", sendBlocked: "admins", time: "Yesterday", preview: "Ongoing voice call \u2022 Dad, Mom", muted: true, call: { kind: "join" } },
  { id: "6", name: "Rafael Souza", time: "Tuesday", preview: "Reacted 👍 to:", reactedTo: { src: svgData('<rect width="100%" height="100%" fill="#5e47de"/>', 40, 40) }, status: { total: 2, seen: 2 } },
  { id: "7", name: "Beatriz Lima", time: "Monday", preview: "Missed video call", call: { kind: "callback", video: true } },
  /* WAWebScheduledChatPreview */
  { id: "8", name: "Carla Mendes", time: "Scheduled", preview: "You scheduled a message", scheduled: true },
  /* WAWebChatGroupSafetyCheckedMessagePreview / WAWebChatGroupSuspendedMessagePreview */
  { id: "9", name: "Unmissable Deals", group: true, time: "Sunday", preview: "Added by non-contact" },
  { id: "10", name: "Raffle Group", group: true, sendBlocked: "suspended", time: "12/03", preview: "This group is no longer available" },
  { id: "12", name: "Class of 2015", group: true, sendBlocked: "left", time: "11/03", preview: "You left" },
  { id: "11", name: "Journal", time: "Yesterday", preview: "See you Thursday!", locked: true },
]

const initialMessages: Message[] = [
  { id: "m0", kind: "call", from: "Ana", direction: "missed", time: "09:12" },
  { id: "m0b", kind: "call", from: "Pedro", direction: "incoming", video: true, joined: 3, time: "09:20" },
  { id: "m0c", kind: "call", from: "Carla", direction: "missed", group: true, time: "09:31" },
  { id: "m0d", kind: "call", from: "me", direction: "outgoing", unanswered: true, time: "09:35", status: "read" },
  { id: "m1", kind: "text", from: "Ana", text: "Hey all, the new chat list prototype is live", time: "10:31" },
  { id: "m1b", kind: "link", from: "Ana", text: "https://fastwa.dev/prototype", url: "https://fastwa.dev/prototype", title: "Fastwa — Chat list prototype", description: "Hover, selection and filter states for the new list.", time: "10:31" },
  { id: "m2", kind: "document", from: "Pedro", name: "Spec-v3.pdf", size: "1.2 MB", pages: 14, time: "10:33" },
  { id: "m2e", kind: "text", from: "Pedro", text: "🔥🚀", time: "10:34" },
  { id: "m3", kind: "text", from: "me", text: "Looks really good! I just think the spacing between the avatar and the name is a bit too big", time: "10:35", status: "read", reactions: ["❤️", "👍"] },
  { id: "m4", kind: "text", from: "Pedro", text: "Agreed, 12px should do it", time: "10:38", quote: { author: "You", text: "I just think the spacing between the avatar and the name is a bit too big" } },
  { id: "m4b", kind: "text", from: "Ana", text: "Already fixed my part 👍", time: "10:38", quote: { author: "Pedro", text: "Payment message • Amount unavailable" } },
  { id: "m4s", kind: "text", from: "Ana", text: "Watched the series finale last night: ||the villain was the brother|| 😱", time: "10:38" },
  { id: "m4l", kind: "text", from: "Carla", time: "10:38", text: "Summary of yesterday's meeting:\n1. The chat list gets filters by custom list.\n2. The composer now accepts drag-and-drop files.\n3. Call bubbles show how many people joined.\n4. Per-chat themes move to the next cycle.\n5. Review accessibility of the context menus.\n6. Measure how long the sticker picker takes to open.\n7. Document the new tokens in the README.\n8. Schedule the next review for Friday." },
  { id: "m5s", kind: "sticker", from: "Pedro", src: emojiSticker("🥳", "#d1c4ff"), time: "10:39" },
  { id: "m5q", kind: "document", from: "Carla", name: "invoice-2024.zip", size: "2.1 MB", quarantined: true, time: "10:39" },
  { id: "m5", kind: "voice", from: "Pedro", duration: 23, time: "10:39" },
  { id: "m5b", kind: "voice", from: "Pedro", duration: 41, time: "10:39", mediaState: "download" },
  { id: "m5c", kind: "voice", from: "Ana", duration: 95, time: "10:40", audio: true },
  { id: "m5d", kind: "link", from: "Carla", text: "https://fastwа.dev/login", url: "https://xn--fastw-6ve.dev/login", title: "fastwа.dev", description: "Link preview", time: "10:40" },
  { id: "m5e", kind: "link", from: "Ana", text: "https://video.example.com/watch/demo", url: "https://video.example.com/watch/demo", title: "Prototype demo", description: "video.example.com", video: true, time: "10:40" },
  {
    id: "m6", kind: "poll", from: "me", question: "Which spacing?", time: "10:40", status: "read", selected: ["b"],
    options: [{ id: "a", label: "8px", votes: 1 }, { id: "b", label: "12px", votes: 3 }, { id: "c", label: "16px", votes: 0 }],
  },
  { id: "m6b", kind: "event", from: "Ana", title: "Sprint review", date: "Fri, 15:00 – 16:00", location: "Room 3 / Google Meet", time: "10:40" },
  { id: "x6c", kind: "event", from: "me", title: "Cycle retro", date: "Mon, 10:00 – 10:30", call: "video", time: "10:40", status: "read" },
  { id: "x6d", kind: "event", from: "Pedro", title: "Happy hour", date: "Thu, 18:00", location: "Joe's Bar", canceled: true, time: "10:40" },
  { id: "x6e", kind: "invite", from: "Carla", group: "Design System", time: "10:41" },
  { id: "x6f", kind: "invite", from: "Carla", group: "Hackathon 2025", expired: true, time: "10:41" },
  { id: "x6g", kind: "contact", from: "Pedro", name: "Juliana Prado", time: "10:41" },
  { id: "x6h2", kind: "contact", from: "Pedro", name: "Juliana Prado and 2 other contacts", time: "10:41" },
  { id: "x6h3", kind: "link", from: "Ana", text: "You in? https://fastwa.dev/e/barbecue", url: "https://fastwa.dev/e/barbecue", title: "Saturday barbecue", description: "Event", event: true, time: "10:41" },
  { id: "x6h", kind: "viewOnce", from: "Ana", media: "video", expired: true, time: "10:41" },
  { id: "x6i", kind: "liveLocation", from: "Pedro", time: "10:41" },
  { id: "x6j", kind: "unsupported", from: "Carla", time: "10:41" },
  { id: "x6k", kind: "text", from: "me", text: "I kept this one so it won't disappear 🙂", kept: true, disappearing: false, time: "10:41", status: "read" },
  { id: "x6l", kind: "text", from: "me", text: "This message wasn't sent", time: "10:42", status: "error", edited: true, failReason: "edit" },
  { id: "x6n", kind: "document", from: "Pedro", name: "Contract-2023.pdf", size: "1.2 MB", issue: "missing", time: "10:42" },
  { id: "x6o", kind: "document", from: "Carla", name: "installer.exe", size: "3.4 MB", issue: "harmful", time: "10:42" },
  { id: "x6p", kind: "document", from: "Ana", name: "export.wabak", size: "220 kB", issue: "unsupported", time: "10:42" },
  { id: "x6r", kind: "document", from: "Ana", name: "Briefing.pdf", size: "2.1 MB", pages: 12, issue: "pdf", time: "10:42" },
  { id: "x6q", kind: "document", from: "me", name: "Spreadsheet-final.xlsx", size: "96 kB", issue: "changed", status: "error", failReason: "media", time: "10:42" },
  { id: "x6m", kind: "text", from: "Ana", text: "This one disappears in 24 hours ⏳", disappearing: true, time: "10:42" },
  { id: "m6c", kind: "album", from: "Pedro", time: "10:40", images: ["#1daa61", "#5e47de", "#d42a66", "#027eb5", "#c4532d", "#9d6c2c"].map((c, i) => ({ id: `al${i}`, src: svgData(`<rect width="100%" height="100%" fill="${c}"/><circle cx="80" cy="64" r="22" fill="white" opacity=".5"/><path d="M0 160 60 96l40 40 20-20 40 44Z" fill="white" opacity=".35"/>`) })) },
  { id: "m7", kind: "text", from: "me", text: "Fixed ✅", time: "10:41", status: "delivered" },
]

/** Group members: one WDS avatar colour drives both the photo placeholder and the author name. */
const authorAvatar: Record<string, AvatarColor> = { Ana: "pink", Pedro: "cobalt" }
const authorColors: Record<string, string> = {
  Ana: "text-wa-avatar-pink-foreground",
  Pedro: "text-wa-avatar-cobalt-foreground",
}

function svgData(body: string, w = 160, h = 160) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`
  )}`
}

/** The composer's emoji/sticker toggle: the floating panel centers over it. */
const expressionsAnchor = () => document.querySelector("[data-expressions-toggle]")

function emojiSticker(emoji: string, bg: string) {
  return svgData(
    `<circle cx="80" cy="80" r="74" fill="${bg}" stroke="white" stroke-width="8"/><text x="80" y="104" font-size="72" text-anchor="middle" font-family="Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji">${emoji}</text>`
  )
}

const stickerPacks: StickerPack[] = [
  {
    id: "faces",
    name: "Reactions",
    stickers: [
      ["😂", "#ffd279", "laughing"], ["😍", "#ffabc7", "love"], ["😎", "#93d7f5", "cool"], ["🥳", "#d1c4ff", "party"],
      ["😴", "#cbf2ee", "sleepy"], ["🤯", "#fdc1ad", "mind blown"], ["👍", "#acfcac", "ok"], ["🙏", "#fff0d4", "thanks"],
    ].map(([e, c, l], i) => ({ id: `f${i}`, src: emojiSticker(e, c), label: l, emojis: [e] })),
  },
  {
    id: "animals",
    name: "Animals",
    stickers: [
      ["🐶", "#f4ded1"], ["🐱", "#ffe4af"], ["🦊", "#fee2d8"], ["🐼", "#eeeeee"], ["🐸", "#d9fdd3"], ["🦄", "#e8e0ff"],
    ].map(([e, c], i) => ({ id: `a${i}`, src: emojiSticker(e, c), label: e, emojis: [e] })),
  },
]

const demoGifs: Gif[] = [
  ["#1daa61", 200, 150, "Yay"], ["#5e47de", 200, 260, "Wow"], ["#d42a66", 200, 200, "Love"],
  ["#0063cb", 200, 140, "Ok"], ["#c4532d", 200, 230, "Haha"], ["#027eb5", 200, 170, "Bye"],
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

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never
type NewMessage = DistributiveOmit<Message, "id" | "from" | "time" | "status">

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("")
}

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

/** Edits are allowed for 15 minutes after sending (WAWebMessageEditModal). */
const editWindowPassed = (sentAt: number) => Date.now() - sentAt > 15 * 60_000

function previewOf(m: Message) {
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
      return m.media === "photo" ? "View once photo" : m.media === "video" ? "View once video" : "View once voice message"
    case "liveLocation":
      return "Live location"
    case "unsupported":
      return "Message"
  }
}

export function ChatApp() {
  const [chats, setChats] = React.useState(initialChats)
  const [activeId, setActiveId] = React.useState("1")
  const [filter, setFilter] = React.useState("all")
  const [callingBanner, setCallingBanner] = React.useState(true)
  const [notifBar, setNotifBar] = React.useState(true)
  const [callsNux, setCallsNux] = React.useState(true)
  /** WAWebChatLockCodeModal: null = closed. Demo secret code is 1234. */
  const [lockCode, setLockCode] = React.useState<string | null>(null)
  const [lockError, setLockError] = React.useState(false)
  const [unmuteAsk, setUnmuteAsk] = React.useState(false)
  const [quarantine, setQuarantine] = React.useState(false)
  const [rsvp, setRsvp] = React.useState<Record<string, "going" | "maybe" | "not-going">>({})
  /** WAWebMessageEditModal / WAWebPinMessageModal state. */
  const [editing, setEditing] = React.useState<{ id: string; text: string } | null>(null)
  const [pinning, setPinning] = React.useState<Message | null>(null)
  const [pinned, setPinned] = React.useState<string[]>([])
  const [editLimit, setEditLimit] = React.useState(false)
  const [pinFor, setPinFor] = React.useState("7 days")
  const [scheduling, setScheduling] = React.useState<string | null>(null)
  const [scheduledCount, setScheduledCount] = React.useState(1)
  const [scheduleLimit, setScheduleLimit] = React.useState(false)
  const [scheduleDate, setScheduleDate] = React.useState<Date | null>(null)
  const [moreLoaded, setMoreLoaded] = React.useState<"idle" | "loading" | "done">("idle")
  const startEdit = (m: Message) => {
    if (m.kind !== "text") return
    // WAWebMessageEditModal: 15 minutes to edit; demo messages are older.
    if (!m.sentAt || editWindowPassed(m.sentAt)) return setEditLimit(true)
    setEditing({ id: m.id, text: m.text })
  }
  const [showArchived, setShowArchived] = React.useState(false)
  /** WAWebLockedChatsDrawer, opened with the secret code. */
  const [showLocked, setShowLocked] = React.useState(false)
  const [lockedQuery, setLockedQuery] = React.useState("")
  const [codeSetup, setCodeSetup] = React.useState(false)
  /** WAWebVcardModalDetails / WAWebVcardWidChoiceModal. */
  const [vcard, setVcard] = React.useState<null | { name: string; choose: boolean }>(null)
  /** WAWebViewRepliesThreadsModal. */
  const [replies, setReplies] = React.useState<Message | null>(null)
  /** WAWebContactEditDrawer. */
  const [editContact, setEditContact] = React.useState<null | { name: string; phone: string; sync: boolean }>(null)
  const [editingSubject, setEditingSubject] = React.useState<string | null>(null)
  const [listItems, setListItems] = React.useState<string[]>([])
  const [listPicker, setListPicker] = React.useState(false)
  /** WAWebMultiSelectChatList (Forward). */
  const [forwarding, setForwarding] = React.useState<null | { message: Message; ids: string[] }>(null)
  const [listWidth, setListWidth] = React.useState<number | null>(null)
  const [openLink, setOpenLink] = React.useState<string | null>(null)
  const [listQuery, setListQuery] = React.useState("")
  /** WAWebCartDrawer opened from WAWebJumpToButtons. */
  const [cartOpen, setCartOpen] = React.useState(false)
  const [cart, setCart] = React.useState([
    { id: "p1", name: "Fastwa T-shirt", price: 59.9, qty: 1 },
    { id: "p2", name: "Ceramic mug", price: 34.5, qty: 2 },
  ])
  const [pip, setPip] = React.useState<null | { title: string; url: string }>(null)
  const [recentSearches, setRecentSearches] = React.useState(["prototype", "meeting"])
  /** Custom chat lists (WAWebLabelsDropdown / WAWebChatListFiltersNewListButton). */
  const [lists, setLists] = React.useState<{ id: string; name: string; chatIds: string[] }[]>([{ id: "work", name: "Trabalho", chatIds: ["1", "4"] }])
  const [listEdit, setListEdit] = React.useState<{ id: string; name: string } | null>(null)
  /** Multi-select mode (Select chats). */
  const [selecting, setSelecting] = React.useState<string[] | null>(null)
  /** Message selection mode (WAWebSelectModeFooter): Delete selects the message first. */
  const [msgSelect, setMsgSelect] = React.useState<string[] | null>(null)
  const [reactFor, setReactFor] = React.useState<string | null>(null)
  const [chatClosed, setChatClosed] = React.useState(false)
  /** Confirmation dialogs for chat actions. */
  const [confirm, setConfirm] = React.useState<
    | null
    | { kind: "block"; chat: Chat }
    | { kind: "clear"; chat: Chat }
    | { kind: "exit"; chat: Chat }
    | { kind: "deleteGroup"; chat: Chat }
    | { kind: "pinLimit" }
    | { kind: "markAll" }
    | { kind: "lockApp" }
    | { kind: "lockArchived"; chat: Chat }
    | { kind: "clearSelected" }
    | { kind: "deleteSelected" }
    | { kind: "deleteContact"; chat: Chat }
    | { kind: "report"; chat: Chat }
    | { kind: "adminReview"; message: Message }
    | { kind: "membersRemoved" }
    | { kind: "safety" }
    | { kind: "suspended"; chat: Chat }
    | { kind: "saveFailed" }
    | { kind: "invite"; number: string }
    | { kind: "inviteFailed"; number: string }
    | { kind: "deleteChat"; chat: Chat }
    | { kind: "reportMessage"; message: Message }
    | { kind: "unknownSafety" }
    | { kind: "guide" }
    | { kind: "sharePhone"; chat: Chat }
    | { kind: "docIssue"; issue: "missing" | "harmful" | "unsupported" | "changed" | "pdf"; name: string }
    | { kind: "historyBundle" }
    | { kind: "deleteMessages"; ids: string[] }
    | { kind: "verified" }
    | { kind: "psaBlock" }
    | { kind: "resetLink" }
    | { kind: "removeLinkMembers" }
    | { kind: "capiAbout" }
    | { kind: "webSearch"; text: string }
    | { kind: "eventLink"; state: "loading" | "gone" | "error" }
    | { kind: "smsInvite"; count: number }
    | { kind: "multiVcardError" }
  >(null)
  /** WAWebContactsModal (attach > Contact). */
  const [contactsOpen, setContactsOpen] = React.useState(false)
  const [membershipQs, setMembershipQs] = React.useState(false)
  const [memberTag, setMemberTag] = React.useState("")
  const [tagDraft, setTagDraft] = React.useState<string | null>(null)
  /** New group flow: pick members, then WAWebNameGroupModal. */
  const [newGroup, setNewGroup] = React.useState<null | { step: "pick" | "name"; ids: string[]; name: string }>(null)
  /** WAWebGroupHistoryNewMemberAddDialog after picking members to add. */
  const [historyAdd, setHistoryAdd] = React.useState<null | { send: boolean }>(null)
  /** New contact form (WAWebContactPhoneNumberFields). */
  const [newContact, setNewContact] = React.useState<null | { first: string; last: string; country: string; phone: string; username: boolean }>(null)
  const [reportToo, setReportToo] = React.useState(false)
  const [keepStarred, setKeepStarred] = React.useState(true)
  /** WAWebDragAndDrop overlay while files are dragged over the conversation. */
  const [dragging, setDragging] = React.useState(false)
  const [callPick, setCallPick] = React.useState<string[]>([])
  const [messages, setMessages] = React.useState(initialMessages)
  const [draft, setDraft] = React.useState("")
  const [replyTo, setReplyTo] = React.useState<Message | null>(null)
  const [trayOpen, setTrayOpen] = React.useState(false)
  const [pollVariant, setPollVariant] = React.useState<"poll" | "quiz">("poll")
  const [atBottom, setAtBottom] = React.useState(true)
  const [panel, setPanel] = React.useState<null | "info" | "search" | "media" | "permissions" | "theme" | { message: Message }>(null)
  const [themes, setThemes] = React.useState<Record<string, ChatThemeValue>>({})
  /** WAWebLimitSharingSettingRow ("Advanced chat privacy"). */
  const [limitSharing, setLimitSharing] = React.useState(false)
  /** WAWebPrivacyNarrativeE2ESummary dialog. */
  const [e2eOpen, setE2eOpen] = React.useState(false)
  /** Connection / sync butterbars above the chat list (demo switcher in the menu). */
  const [butter, setButter] = React.useState<ButterKind | null>(null)
  /** Disappearing-messages timer per chat and its first-use NUX. */
  const [ephemeral, setEphemeral] = React.useState<Record<string, string>>({})
  const [ephemeralPick, setEphemeralPick] = React.useState<string | null>(null)
  const [ephemeralNux, setEphemeralNux] = React.useState<string | null>(null)
  /** WAWebKicNux: shown the first time a message is kept. */
  const [kicNux, setKicNux] = React.useState<"unseen" | "open" | "seen">("unseen")
  const [descBanner, setDescBanner] = React.useState(true)
  const keep = (id: string) => {
    setMessages((ms) => ms.map((x) => (x.id === id ? { ...x, kept: true, disappearing: false } : x)))
    if (kicNux === "unseen") setKicNux("open")
    else toast("Message kept")
  }
  /** WAWebNewGroupPermissionsSettings */
  const [perms, setPerms] = React.useState({ editSettings: true, sendMessages: true, addMembers: true, inviteLink: true, approve: true, history: true })
  const [approveConfirm, setApproveConfirm] = React.useState(false)
  const [newChat, setNewChat] = React.useState(false)
  const [pollOpen, setPollOpen] = React.useState(false)
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false)
  const [media, setMedia] = React.useState<ComposerMedia[] | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [recording, setRecording] = React.useState<{
    seconds: number
    levels: number[]
    paused: boolean
    viewOnce?: boolean
    /** Paused draft preview: position 0..1 while it plays. */
    preview?: number
  } | null>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const active = chats.find((c) => c.id === activeId) ?? chats[0]

  const visible = chats.filter((c) =>
    (showLocked || !listQuery.trim() || c.name.toLowerCase().includes(listQuery.trim().toLowerCase())) &&
    (showLocked
      ? !!c.locked && c.name.toLowerCase().includes(lockedQuery.trim().toLowerCase())
      : showArchived
      ? !!c.archived && !c.locked
      : c.archived || c.locked
      ? false
      : filter === "unread"
        ? c.unread
        : filter === "groups"
          ? c.group
          : filter === "favorites"
            ? c.pinned
            : filter === "contacts"
              ? !c.group && c.id !== "4"
              : filter === "nonContacts"
                ? c.id === "4" || c.id === "9"
                : filter === "mentions"
                  ? c.id === "1"
                  : filter === "community"
                    ? !!c.community
            : filter.startsWith("list:")
              ? lists.find((l) => `list:${l.id}` === filter)?.chatIds.includes(c.id)
              : true)
  )

  const scrollToEnd = (smooth = false) => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" })
  }

  React.useEffect(() => {
    scrollToEnd()
  }, [messages])

  const recordingLive = recording != null && !recording.paused
  const previewPlaying = recording?.preview != null && recording.paused

  React.useEffect(() => {
    if (!recordingLive) return
    const id = setInterval(() => {
      setRecording((r) =>
        r && { ...r, seconds: r.seconds + 0.1, levels: [...r.levels.slice(-60), 0.2 + Math.random() * 0.8] }
      )
    }, 100)
    return () => clearInterval(id)
  }, [recordingLive])

  React.useEffect(() => {
    if (!previewPlaying) return
    const id = setInterval(() => {
      setRecording((r) => {
        if (!r || r.preview == null) return r
        const next = r.preview + 0.1 / Math.max(1, r.seconds)
        return { ...r, preview: next >= 1 ? undefined : next }
      })
    }, 100)
    return () => clearInterval(id)
  }, [previewPlaying])

  const send = (m: NewMessage) => {
    const msg = {
      ...m,
      id: crypto.randomUUID(),
      from: "me",
      time: now(),
      status: "sent",
      sentAt: Date.now(),
      quote: replyTo ? { author: replyTo.from === "me" ? "You" : replyTo.from, text: previewOf(replyTo) } : undefined,
    } as Message
    setMessages((ms) => [...ms, msg])
    setChats((cs) => cs.map((c) => (c.id === activeId ? { ...c, preview: previewOf(msg), previewStatus: "sent", time: msg.time, typing: false } : c)))
    setReplyTo(null)
    // Simulate delivery receipts.
    setTimeout(() => setMessages((ms) => ms.map((x) => (x.id === msg.id ? { ...x, status: "delivered" } : x))), 900)
    setTimeout(() => setMessages((ms) => ms.map((x) => (x.id === msg.id ? { ...x, status: "read" } : x))), 2200)
  }

  /** Reactions added in this session are yours ("Click to remove" in the details pane). */
  const [myReactions, setMyReactions] = React.useState<Set<string>>(() => new Set())
  const react = (id: string, emoji: string) => {
    setMyReactions((s) => {
      const n = new Set(s)
      const k = `${id}:${emoji}`
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })
    return setMessages((ms) =>
      ms.map((m) => {
        if (m.id !== id) return m
        const has = m.reactions?.includes(emoji)
        return { ...m, reactions: has ? m.reactions!.filter((r) => r !== emoji) : [...(m.reactions ?? []), emoji] }
      })
    )
  }

  const insertEmoji = (emoji: string) => {
    const el = textareaRef.current
    const start = el?.selectionStart ?? draft.length
    const end = el?.selectionEnd ?? draft.length
    const next = draft.slice(0, start) + emoji + draft.slice(end)
    setDraft(next)
    requestAnimationFrame(() => {
      el?.setSelectionRange(start + emoji.length, start + emoji.length)
    })
  }

  const updateChat = (id: string, patch: Partial<Chat>) =>
    setChats((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)))

  return (
    <EmojiSpriteProvider>
    <TooltipProvider>
      <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
        <NavRail>
          <NavRailGroup>
            <NavRailItem label="Chats" active badge={chats.reduce((n, c) => n + (c.unread && !c.muted ? c.unread : 0), 0)}>
              <MessageCircle />
            </NavRailItem>
            {/* WAWebVoipCallingNavNux */}
            <Popover open={callsNux} onOpenChange={setCallsNux}>
              <PopoverAnchor asChild>
                <span className="flex">
                  <NavRailItem label="Calls" onClick={() => setCallsNux(false)}>
                    <Phone />
                  </NavRailItem>
                </span>
              </PopoverAnchor>
              <PopoverContent side="right" align="start" arrow className="w-64 px-3 pt-[9px] pb-[11px] text-sm">
                <p>View recent calls, or start a new one with up to 32 people.</p>
                <div className="flex justify-end pt-2">
                  <Button size="sm" variant="borderless" onClick={() => setCallsNux(false)}>OK</Button>
                </div>
              </PopoverContent>
            </Popover>
            <NavRailItem label="Status" aria-label="Updates in Status" badge>
              <CircleDashed />
            </NavRailItem>
            {/* WAWebSharableEventNavBarItem */}
            <NavRailItem label="Events" aria-label="Updates in Events" onClick={() => setConfirm({ kind: "eventLink", state: "error" })}>
              <CalendarDays />
            </NavRailItem>
            <NavRailItem label="Communities">
              <Users />
            </NavRailItem>
          </NavRailGroup>
          <NavRailGroup>
            <NavRailItem label="Starred messages">
              <Star />
            </NavRailItem>
            <NavRailItem label="Settings">
              <Settings />
            </NavRailItem>
            <NavRailSeparator />
            <Avatar size="sm">
              <AvatarFallback color="green">ME</AvatarFallback>
            </Avatar>
          </NavRailGroup>
        </NavRail>

        {/* Sidebar */}
        {newChat && newContact && (
          (() => {
            const country = COUNTRIES.find((c) => c.code === newContact.country)!
            const digits = newContact.phone.replace(/\D/g, "")
            // Demo lookup: numbers ending in 1234 are saved, in 0 are not on WhatsApp.
            const lookup: PhoneLookup | undefined = !digits
              ? undefined
              : digits.length !== country.length
                ? "invalid"
                : digits.endsWith("1234")
                  ? "in-contacts"
                  : digits.endsWith("0")
                    ? "not-on-whatsapp"
                    : "on-whatsapp"
            const set = (p: Partial<NonNullable<typeof newContact>>) => setNewContact((x) => x && { ...x, ...p })
            return (
              <div className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col">
                <SidePanel side="left">
                  <SidePanelHeader title="New contact" variant="back" onClose={() => setNewContact(null)} />
                  <SidePanelBody className="gap-6 px-6 py-4">
                    <Input aria-label="First name" placeholder="First name" value={newContact.first} onChange={(e) => set({ first: e.target.value })} />
                    <Input aria-label="Last name" placeholder="Last name" value={newContact.last} onChange={(e) => set({ last: e.target.value })} />
                    <PhoneNumberField
                      country={newContact.country}
                      onCountryChange={(code) => set({ country: code })}
                      value={newContact.phone}
                      onValueChange={(v) => set({ phone: v })}
                      lookup={lookup}
                      onViewContact={() => { setNewContact(null); setNewChat(false); setActiveId("2") }}
                      onInvite={() => setConfirm({ kind: "invite", number: `${country.dial} ${newContact.phone}` })}
                    />
                    {/* WAWebContactEditAddInfoButtons */}
                    {newContact.username ? (
                      <Input aria-label="Username" placeholder="@username" />
                    ) : (
                      <Button variant="ghost" className="self-start" onClick={() => set({ username: true })}><Plus /> Add username</Button>
                    )}
                    <Button
                      className="self-center"
                      disabled={!newContact.first.trim() || lookup === "invalid" || !digits}
                      onClick={() => {
                        // Demo: numbers ending in 0000 fail (WAWebFailedToSaveContactPopup).
                        if (digits.endsWith("0000")) return setConfirm({ kind: "saveFailed" })
                        toast(`${newContact.first} saved`)
                        setNewContact(null)
                      }}
                    >
                      Save
                    </Button>
                  </SidePanelBody>
                </SidePanel>
              </div>
            )
          })()
        )}
        {newChat && !newContact && (
          <div className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col">
            <SidePanel side="left">
              <SidePanelHeader title="New chat" variant="back" onClose={() => setNewChat(false)} />
              <ContactPicker
                multiple={false}
                contacts={chats.filter((c) => !c.group).map((c) => ({
                  id: c.id,
                  name: c.name,
                  subtitle: "Hey there! I am using Fastwa.",
                  avatar: (
                    <Avatar size="md">
                      <AvatarFallback color={getAvatarColor(c.name)}>{initials(c.name)}</AvatarFallback>
                    </Avatar>
                  ),
                }))}
                header={
                    <List>
                      <ListItem onClick={() => setNewGroup({ step: "pick", ids: [], name: "" })}>
                        <ListItemIcon variant="primary"><Users /></ListItemIcon>
                        <ListItemContent><ListItemTitle>New group</ListItemTitle></ListItemContent>
                      </ListItem>
                      <ListItem onClick={() => setNewContact({ first: "", last: "", country: "BR", phone: "", username: false })}>
                        <ListItemIcon variant="primary"><UserPlus /></ListItemIcon>
                        <ListItemContent><ListItemTitle>New contact</ListItemTitle></ListItemContent>
                      </ListItem>
                      <ListItem onClick={() => setConfirm({ kind: "smsInvite", count: 3 })}>
                        <ListItemIcon variant="primary"><Send /></ListItemIcon>
                        <ListItemContent><ListItemTitle>Invite friends</ListItemTitle></ListItemContent>
                      </ListItem>
                    </List>
                }
                renderEmpty={(q) =>
                  q.replace(/\D/g, "").length >= 8 ? (
                    <UnknownContactRow number={q} blocked={chats.some((c) => c.blocked && c.name === q)} onClick={() => toast(`Starting chat with ${q}`)} />
                  ) : undefined
                }
                onPick={(c) => {
                  setActiveId(c.id)
                  setNewChat(false)
                }}
              />
            </SidePanel>
          </div>
        )}
        <aside
          style={listWidth ? { width: listWidth } : undefined}
          className={`${newChat ? "hidden" : "flex"} relative w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r bg-background`}
        >
          {/* WAWebChatlistResizeHandle */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize the chat list panel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                const el = e.currentTarget.parentElement!
                setListWidth(Math.min(560, Math.max(280, el.offsetWidth + (e.key === "ArrowRight" ? 16 : -16))))
              }
            }}
            onPointerDown={(e) => {
              const el = e.currentTarget.parentElement!
              const start = e.clientX
              const w0 = el.offsetWidth
              const move = (ev: PointerEvent) => setListWidth(Math.min(560, Math.max(280, w0 + ev.clientX - start)))
              const up = () => {
                window.removeEventListener("pointermove", move)
                window.removeEventListener("pointerup", up)
              }
              window.addEventListener("pointermove", move)
              window.addEventListener("pointerup", up)
            }}
            className="absolute inset-y-0 -right-1 z-10 w-2 cursor-col-resize outline-none hover:bg-primary/20 focus-visible:bg-primary/30"
          />
          <div className="flex h-16 shrink-0 items-center gap-1 px-5">
            <PanelTitle>Fastwa</PanelTitle>
            <Button variant="ghost" size="icon" aria-label="New chat" onClick={() => setNewChat(true)}>
              <MessageSquarePlus />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <EllipsisVertical />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setNewGroup({ step: "pick", ids: [], name: "" })}><Users /> New group</DropdownMenuItem>
                <DropdownMenuItem><Star /> Starred messages</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSelecting([])}><ListFilter /> Select chats</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setConfirm({ kind: "markAll" })}><CheckCheck /> Mark all as read</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setConfirm({ kind: "lockApp" })}><Lock /> Lock app</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setShortcutsOpen(true)}><Keyboard /> Keyboard shortcuts</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger><WifiOff /> Demo banners</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    {BUTTER_DEMOS.map(([k, label]) => (
                      <DropdownMenuItem key={k} onSelect={() => setButter(k)}>{label}</DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex flex-col gap-3 px-4 pb-3">
            {/* WAWebChatListSearch: placeholder follows the active filter */}
            <SearchInput value={listQuery} onChange={(e) => setListQuery(e.target.value)} placeholder={SEARCH_PLACEHOLDER[filter] ?? (filter.startsWith("list:") ? "Search labelled chats" : "Search or start a new chat")} />
            <ChipGroup aria-label="Chat filters" type="single" value={filter} onValueChange={(v) => v && setFilter(v)}>
              <ChipGroupItem value="all">All</ChipGroupItem>
              <ChipGroupItem value="unread" aria-label="Unread chats filter">Unread</ChipGroupItem>
              <ChipGroupItem value="favorites">Favorites</ChipGroupItem>
              <ChipGroupItem value="groups">Groups</ChipGroupItem>
              {lists.map((l) => (
                /* WAWebListChatListFilterRightClickMenu */
                <ContextMenu key={l.id}>
                  <ContextMenuTrigger asChild>
                    <ChipGroupItem value={`list:${l.id}`}>{l.name}</ChipGroupItem>
                  </ContextMenuTrigger>
                  <ContextMenuContent>
                    <ContextMenuItem onSelect={() => setListEdit({ id: l.id, name: l.name })}><Pencil /> Edit</ContextMenuItem>
                    <ContextMenuItem onSelect={() => toast("Manage lists would open here")}><ListFilter /> Manage lists</ContextMenuItem>
                    <ContextMenuItem
                      variant="destructive"
                      onSelect={() => {
                        setLists((ls) => ls.filter((x) => x.id !== l.id))
                        if (filter === `list:${l.id}`) setFilter("all")
                      }}
                    >
                      <Trash2 /> Delete list
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              ))}
              {/* WAWebChatListFilterListsDropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" aria-label="More lists" className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border text-muted-foreground hover:bg-wa-highlight">
                    <ChevronDown className="size-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" aria-label="Chat filters menu">
                  {/* WAWebChatListFiltersDynamic */}
                  <DropdownMenuItem onSelect={() => setFilter("unread")}>Unread chats</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setFilter("contacts")}>Contacts</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setFilter("nonContacts")}>Non-contacts</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setFilter("mentions")}>Mentions and replies</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setFilter("community")}>Communities</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => setListEdit({ id: "", name: "" })}><Plus /> New list</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => toast("Manage lists would open here")}><ListFilter /> Manage lists</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ChipGroup>
          </div>
          {selecting && (
            /* Multi-select bar: WAWebSelectAllMenuBarItem, WAWebClearSelectedChatsDropdownItem, WAWebDeleteSelectedChatsDropdownItem */
            <div className="flex h-12 shrink-0 items-center gap-2 border-y bg-wa-wash px-3">
              <Button variant="ghost" size="icon" aria-label="Cancel" onClick={() => setSelecting(null)}><X /></Button>
              <span className="flex-1 text-sm">{selecting.length} selected</span>
              <Button size="sm" variant="borderless" onClick={() => setSelecting(selecting.length === visible.length ? [] : visible.map((c) => c.id))}>
                {selecting.length === visible.length && visible.length > 0 ? "Deselect all" : "Select all"}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Selection options" disabled={selecting.length === 0}><EllipsisVertical /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => { for (const id of selecting) updateChat(id, { archived: true }); setSelecting(null) }}><ArchiveGlyph /> Archive</DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => {
                      setLists((ls) => ls.map((l, i) => (i === 0 ? { ...l, chatIds: [...new Set([...l.chatIds, ...selecting])] } : l)))
                      setSelecting(null)
                    }}
                  >
                    <ListPlus /> Change list
                  </DropdownMenuItem>
                  {lists.some((l) => l.id === filter) && (
                    /* WAWebMixedMultiSelectBar */
                    <DropdownMenuItem
                      onSelect={() => {
                        setLists((ls) => ls.map((l) => (l.id === filter ? { ...l, chatIds: l.chatIds.filter((id) => !selecting.includes(id)) } : l)))
                        setSelecting(null)
                      }}
                    >
                      <ListMinus /> Remove from a list
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onSelect={() => setConfirm({ kind: "clearSelected" })}><Eraser /> Clear selected chats</DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" onSelect={() => setConfirm({ kind: "deleteSelected" })}><Trash2 /> Delete selected chats</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {showLocked ? (
              /* WAWebLockedChatsDrawer */
              <div className="flex flex-col gap-2 px-4 pb-2">
                <div className="flex h-12 items-center gap-4">
                  <Button variant="ghost" size="icon" aria-label="Back" onClick={() => { setShowLocked(false); setLockedQuery("") }}><ArrowLeft /></Button>
                  <span className="flex-1 text-base font-medium">Locked chats</span>
                  <Button variant="ghost" size="sm" onClick={() => setCodeSetup(true)}>Secret code</Button>
                </div>
                <SearchInput aria-label="Search locked chats" placeholder="Search locked chats" value={lockedQuery} onChange={(e) => setLockedQuery(e.target.value)} />
              </div>
            ) : showArchived ? (
              <div className="flex h-12 items-center gap-4 px-4">
                <Button variant="ghost" size="icon" aria-label="Back" onClick={() => setShowArchived(false)}><ArrowLeft /></Button>
                <span className="text-base font-medium">Archived</span>
              </div>
            ) : (
            <>
            <button onClick={() => setShowArchived(true)} className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-6 rounded-xl px-6 text-base hover:bg-wa-highlight">
              <ArchiveGlyph className="size-5 text-primary" />
              <span className="flex-1 text-left">Archived</span>
              <span aria-label="@ message" className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">@</span>
              <span className="text-xs font-medium text-primary">{chats.filter((c) => c.archived).length || 4}</span>
            </button>
            {/* WAWebChatLockedEntryPoint */}
            <button
              type="button"
              onClick={() => setLockCode("")}
              className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-6 rounded-xl px-6 text-base hover:bg-wa-highlight"
            >
              <Lock className="size-5 text-primary" />
              <span className="flex-1 text-left">Locked chats</span>
              {chats.some((c) => c.locked) && <span className="text-xs font-medium text-primary">{chats.filter((c) => c.locked).length}</span>}
            </button>
            </>
            )}
            {butter && !showLocked && <Butterbar kind={butter} onDismiss={() => setButter(null)} onChange={setButter} />}
            {notifBar && !butter && !showLocked && (
              /* WAWebNotificationsM1Butterbar */
              <Alert variant="info" className="mx-3 my-2 w-auto" onDismiss={() => setNotifBar(false)}>
                <BellOff />
                <AlertContent>
                  <AlertTitle className="text-sm">Get message notifications</AlertTitle>
                  <AlertDescription className="text-xs">Make sure you know when you have new messages.</AlertDescription>
                  <button type="button" onClick={() => setNotifBar(false)} className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
                    Turn on
                  </button>
                </AlertContent>
              </Alert>
            )}
            {!notifBar && callingBanner && (
              /* WAWebChatlistCallingActivationBanner */
              <Alert variant="accent" className="mx-3 my-2 w-auto" onDismiss={() => setCallingBanner(false)}>
                <Phone />
                <AlertContent>
                  <AlertTitle className="text-sm">Voice and video calling is now available</AlertTitle>
                  <AlertDescription className="text-xs">Now you can make and join calls on WhatsApp Web.</AlertDescription>
                  <button type="button" onClick={() => toast("Open the Calls tab")} className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
                    Go to Calls
                  </button>
                </AlertContent>
              </Alert>
            )}
            <ChatList>
              {listQuery.trim() && <OrgSearching key={listQuery} query={listQuery.trim()} onOpen={(n) => toast(`Starting chat with ${n}`)} />}
              {filter === "favorites" && !showLocked && !showArchived && (
                /* WAWebAddFavoriteButton */
                <button type="button" onClick={() => toast("Choose chats to add to Favorites")} className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-4 rounded-xl px-4 text-left text-sm text-wa-action-emphasized hover:bg-wa-highlight">
                  <Plus className="size-5" /> Add favorite
                </button>
              )}
              {filter === "unread" && !showLocked && !showArchived && visible.length > 0 && (
                /* WAWebChatlistItem header while filtering */
                <p className="px-6 py-2 text-xs text-muted-foreground">Filtered by unread</p>
              )}
              {visible.length === 0 &&
                (showLocked ? (
                  <EmptyState compact title={lockedQuery ? "No locked chats found" : "You have no locked chats"} />
                ) : showArchived ? (
                  <EmptyState compact title="No archived chats" action={<Button variant="borderless" onClick={() => setShowArchived(false)}>View all chats</Button>} />
                ) : (
                  <EmptyState compact title="No results" action={<Button variant="borderless" onClick={() => setFilter("all")}>Clear filter</Button>} />
                ))}
              {visible.map((chat) => (
                <ContextMenu key={chat.id}>
                  <ContextMenuTrigger asChild>
                    <ChatListItem
                      className="group/chat relative"
                      active={chat.id === activeId}
                      unread={!!chat.unread}
                      aria-selected={selecting ? selecting.includes(chat.id) : undefined}
                      onClick={() => {
                        if (selecting) return setSelecting(selecting.includes(chat.id) ? selecting.filter((x) => x !== chat.id) : [...selecting, chat.id])
                        setActiveId(chat.id)
                        setChatClosed(false)
                        setMsgSelect(null)
                        updateChat(chat.id, { unread: undefined })
                        if (chat.preview === "This group is no longer available") setConfirm({ kind: "suspended", chat })
                      }}
                    >
                      {selecting && (
                        <span
                          aria-hidden
                          data-checked={selecting.includes(chat.id) || undefined}
                          className="mr-1 flex size-[18px] shrink-0 items-center justify-center self-center rounded-[4px] border-2 border-muted-foreground text-primary-foreground data-checked:border-primary data-checked:bg-primary"
                        >
                          {selecting.includes(chat.id) && <Check className="size-3.5" strokeWidth={3} />}
                        </span>
                      )}
                      <ChatListItemAvatar>
                        {(() => {
                          const avatar = (
                            <Avatar size="md">
                              {chat.avatar && <AvatarImage src={chat.avatar} alt="" />}
                              <AvatarFallback color={getAvatarColor(chat.name)}>
                                {chat.group ? <AvatarGroupIcon /> : initials(chat.name)}
                              </AvatarFallback>
                            </Avatar>
                          )
                          // Chat-list status ring keeps the 49px footprint: 41px photo + 4px ring inset.
                          return chat.status ? (
                            <StatusRing total={chat.status.total} seen={chat.status.seen} size={41} inset={4}>
                              {avatar}
                            </StatusRing>
                          ) : (
                            avatar
                          )
                        })()}
                      </ChatListItemAvatar>
                      <ChatListItemBody>
                        <ChatListItemRow>
                          <ChatListItemTitle>{chat.name}</ChatListItemTitle>
                          <ChatListItemTime>{chat.time}</ChatListItemTime>
                        </ChatListItemRow>
                        <ChatListItemRow>
                          <ChatListItemPreview>
                            {chat.typing ? (
                              <TypingText />
                            ) : (
                              <>
                                {chat.previewStatus && <MessageStatus status={chat.previewStatus} />}
                                {chat.call?.kind === "join" ? (
                                  <ChatListItemCallPreview text={chat.preview} />
                                ) : (
                                  <span className="flex min-w-0 items-center gap-1 truncate">
                                    {chat.scheduled && <CalendarClock className="size-4 shrink-0" />}
                                    <EmojiText size={18}>{chat.preview}</EmojiText>
                                    {chat.reactedTo && (
                                      <span
                                        role="button"
                                        tabIndex={0}
                                        aria-label={chat.reactedTo.src ? "Click to open media" : "Couldn't find message"}
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          toast(chat.reactedTo?.src ? "Opening media" : "Couldn't find message")
                                        }}
                                        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.click()}
                                        className="size-5 shrink-0 cursor-pointer overflow-hidden rounded-[4px] bg-wa-wash"
                                      >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        {chat.reactedTo.src && <img src={chat.reactedTo.src} alt="" className="size-full object-cover" />}
                                      </span>
                                    )}
                                  </span>
                                )}
                              </>
                            )}
                          </ChatListItemPreview>
                          {chat.call && (
                            <ChatListItemCallAction
                              kind={chat.call.kind}
                              video={chat.call.video}
                              onAction={() => toast(chat.call!.kind === "join" ? `Joining call in ${chat.name}` : `Calling ${chat.name}…`)}
                              onDismiss={() => updateChat(chat.id, { call: undefined })}
                            />
                          )}
                          <ChatListItemActions>
                            {chat.muted && <BellOff />}
                            {chat.pinned && <Pin className="rotate-45" />}
                            {chat.unread ? <Badge variant={chat.muted ? "muted" : "unread"}>{chat.unread}</Badge> : null}
                          </ChatListItemActions>
                        </ChatListItemRow>
                      </ChatListItemBody>
                      {/* WAWebChatCellV2 hover chevron opens the same menu */}
                      <span
                        role="button"
                        tabIndex={0}
                        aria-label="Open chat context menu"
                        onClick={(e) => {
                          e.stopPropagation()
                          const r = e.currentTarget.getBoundingClientRect()
                          e.currentTarget.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, clientX: r.left, clientY: r.bottom }))
                        }}
                        className="absolute right-3 bottom-2 flex size-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground opacity-0 group-hover/chat:opacity-100 focus-visible:opacity-100"
                      >
                        <ChevronDown className="size-5" />
                      </span>
                    </ChatListItem>
                  </ContextMenuTrigger>
                  <ContextMenuContent>
                    {/* WAWebArchiveMenuItem */}
                    <ContextMenuItem
                      onSelect={() => {
                        if (chat.archived) return updateChat(chat.id, { archived: false })
                        updateChat(chat.id, { archived: true })
                        toast("Chat archived", { action: { label: "Undo", onClick: () => updateChat(chat.id, { archived: false }) } })
                      }}
                    >
                      <ArchiveGlyph /> {chat.archived ? "Unarchive chat" : "Archive chat"}
                    </ContextMenuItem>
                    <ContextMenuItem onSelect={() => updateChat(chat.id, { muted: !chat.muted })}>
                      <BellOff /> {chat.muted ? "Unmute notifications" : "Mute notifications"}
                    </ContextMenuItem>
                    <ContextMenuItem
                      onSelect={() =>
                        !chat.pinned && chats.filter((c) => c.pinned).length >= 3 ? setConfirm({ kind: "pinLimit" }) : updateChat(chat.id, { pinned: !chat.pinned })
                      }
                    >
                      <Pin /> {chat.pinned ? "Unpin chat" : "Pin chat"}
                    </ContextMenuItem>
                    <ContextMenuItem onSelect={() => updateChat(chat.id, { unread: chat.unread ? undefined : 1 })}>
                      <CheckCheck /> {chat.unread ? "Mark as read" : "Mark as unread"}
                    </ContextMenuItem>
                    {/* WAWebChatContextMenuItemEditList / Lock / ViewInfo */}
                    <ContextMenuItem onSelect={() => toast("Added to Favorites")}>
                      <ListPlus /> Add to list
                    </ContextMenuItem>
                    <ContextMenuItem
                      onSelect={() => {
                        /* WAWebChatContextMenuItemUnlock */
                        if (chat.locked) {
                          updateChat(chat.id, { locked: false })
                          return toast("Chat unlocked")
                        }
                        if (chat.archived) return setConfirm({ kind: "lockArchived", chat })
                        updateChat(chat.id, { locked: true })
                        toast("Chat locked")
                      }}
                    >
                      <Lock /> {chat.locked ? "Unlock chat" : "Lock chat"}
                    </ContextMenuItem>
                    <ContextMenuItem onSelect={() => { setActiveId(chat.id); setPanel("info") }}>
                      <Info /> {chat.group ? "Group info" : "Contact info"}
                    </ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem onSelect={() => setConfirm({ kind: "clear", chat })}><Eraser /> Clear chat</ContextMenuItem>
                    {!chat.group && (
                      <ContextMenuItem onSelect={() => (chat.blocked ? updateChat(chat.id, { blocked: false }) : setConfirm({ kind: "block", chat }))}>
                        <Ban /> {chat.blocked ? "Unblock" : "Block"}
                      </ContextMenuItem>
                    )}
                    {/* WAWebDeleteMenuItem */}
                    <ContextMenuItem
                      variant="destructive"
                      onSelect={() => {
                        if (chat.group) return setConfirm({ kind: "exit", chat })
                        setChats((cs) => cs.filter((c) => c.id !== chat.id))
                        toast("Chat deleted")
                      }}
                    >
                      <Trash2 /> {chat.group ? "Exit group and delete" : "Delete chat"}
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              ))}
            </ChatList>
          </div>
        </aside>

        {/* Conversation */}
        {chatClosed ? (
          /* WAWebIntroPanel after "Close chat" */
          <ChatEmpty icon={<MessageSquareText />} title="Fastwa">
            Send and receive messages without keeping your phone online.
          </ChatEmpty>
        ) : (
        <ChatPanel
          pattern={(themes[active.id] ?? DEFAULT_CHAT_THEME).doodles && !themes[active.id]?.image}
          style={chatThemeStyle(themes[active.id] ?? DEFAULT_CHAT_THEME)}
          onDragEnter={(e) => e.dataTransfer.types.includes("Files") && setDragging(true)}
          onDragOver={(e) => dragging && e.preventDefault()}
          onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            const files = [...e.dataTransfer.files]
            const images = files.filter((f) => f.type.startsWith("image/"))
            if (images.length) setMedia(images.map((f, i) => ({ id: `drop${i}`, type: "image" as const, src: URL.createObjectURL(f) })))
            else for (const f of files) send({ kind: "document", name: f.name, size: `${Math.max(1, Math.round(f.size / 1024))} kB` })
          }}
        >
          {dragging && (
            /* WAWebDragAndDrop: absolute, full size, z 1002 */
            <div className="pointer-events-none absolute inset-0 z-[1002] flex flex-col items-center justify-center gap-3 bg-background/85 text-muted-foreground">
              <Paperclip className="size-12" />
              <span className="text-base">Drop files here</span>
            </div>
          )}
          <ChatHeader>
            <Avatar>
              <AvatarFallback color={getAvatarColor(active.name)}>
                {active.group ? <AvatarGroupIcon /> : initials(active.name)}
              </AvatarFallback>
            </Avatar>
            <ChatHeaderInfo onClick={() => setPanel("info")}>
              <ChatHeaderTitle className="flex items-center gap-1">
                {active.name}
                {active.id === "4" && (
                  /* WAWebCheckmarkInfoModal trigger */
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label="Verified account"
                    onClick={(e) => {
                      e.stopPropagation()
                      setConfirm({ kind: "verified" })
                    }}
                    className="inline-flex cursor-pointer text-primary"
                  >
                    <BadgeCheck className="size-4" />
                  </span>
                )}
              </ChatHeaderTitle>
              <ChatHeaderSubtitle>
                {active.sendBlocked === "admins"
                  ? "Only admins can send messages"
                  : active.group
                    ? "Ana, Pedro, You"
                    : active.id === "4"
                      ? /* WAWebUserSubtitle */ "Official WhatsApp account"
                      : active.id === "6" || active.id === "7"
                        ? "click here for contact info"
                        : <Presence key={active.id} />}
              </ChatHeaderSubtitle>
            </ChatHeaderInfo>
            {active.id === "2" && (
              <button
                type="button"
                aria-label="Quote text status"
                onClick={() => setDraft("> In a meeting until 3pm\n")}
                className="hidden max-w-[180px] cursor-pointer truncate rounded-2xl rounded-bl-sm bg-wa-wash px-3 py-1 text-xs md:block"
              >
                🗓️ In a meeting until 3pm
              </button>
            )}
            <ChatHeaderActions>
              {active.group ? (
                /* WAWebGroupCallDropdownWithTrigger + WAWebGroupCallParticipantSelector */
                <Popover onOpenChange={(o) => o && setCallPick(["Ana", "Pedro"])}>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Group call"><Video /></Button>
                  </PopoverTrigger>
                  <PopoverContent align="end" className="w-80 p-0 shadow-[0_12px_16px_-4px_rgb(10_10_10/.1)]">
                    <p className="px-4 pt-4 pb-2 text-sm text-muted-foreground">Select people to start a call</p>
                    <div className="flex flex-col pb-2">
                      {["Ana", "Pedro"].map((n) => (
                        <label key={n} className="flex h-14 cursor-pointer items-center gap-3 px-4 hover:bg-wa-highlight">
                          <Avatar size="sm"><AvatarFallback color={authorAvatar[n] ?? getAvatarColor(n)}>{n[0]}</AvatarFallback></Avatar>
                          <span className="flex-1 text-base">{n}</span>
                          <Checkbox
                            checked={callPick.includes(n)}
                            onCheckedChange={(v) => setCallPick((p) => (v ? [...p, n] : p.filter((x) => x !== n)))}
                          />
                        </label>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 border-t px-4 py-3">
                      <span className="flex-1 text-sm text-muted-foreground">{callPick.length} selected</span>
                      {(["voice", "video"] as const).map((t) => (
                        <PopoverClose key={t} asChild>
                          <Button
                            size="sm"
                            variant={t === "video" ? "filled" : "tonal"}
                            disabled={callPick.length === 0}
                            aria-label={`Call ${callPick.length} selected (${t})`}
                            onClick={() => toast(`Calling ${callPick.join(", ")}…`)}
                          >
                            {t === "video" ? <Video /> : <Phone />} {t === "video" ? "Video" : "Voice"}
                          </Button>
                        </PopoverClose>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              ) : (
                <>
                  <Button variant="ghost" size="icon" aria-label="Video call" onClick={() => setConfirm({ kind: "guide" })}><Video /></Button>
                  <Button variant="ghost" size="icon" aria-label="Voice call"><Phone /></Button>
                </>
              )}
              <Button variant="ghost" size="icon" aria-label="Search" onClick={() => setPanel("search")}><Search /></Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Chat menu"><EllipsisVertical /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => setPanel("info")}><Info /> {active.group ? "Group info" : "Contact info"}</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setMsgSelect([])}><SquareCheck /> Select messages</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => updateChat(active.id, { muted: !active.muted })}><BellOff /> {active.muted ? "Unmute notifications" : "Mute notifications"}</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setPanel("theme")}><Palette /> Chat theme</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setEphemeralPick(ephemeral[active.id] ?? "Off")}><Timer /> Disappearing messages</DropdownMenuItem>
                  {/* WAWebContactMenuDropdown */}
                  <DropdownMenuItem onSelect={() => updateChat(active.id, { pinned: !active.pinned })}>
                    <Heart /> {active.pinned ? "Remove from favourites" : "Add to favourites"}
                  </DropdownMenuItem>
                  {active.group && <DropdownMenuItem onSelect={() => toast("Starting a group call…")}><Phone /> New group call</DropdownMenuItem>}
                  <DropdownMenuItem
                    onSelect={() => {
                      const sel = window.getSelection()?.toString()
                      if (sel) void navigator.clipboard?.writeText(sel)
                      toast(sel ? "Copied" : "Select text in the chat first")
                    }}
                  >
                    <Copy /> Copy selection
                  </DropdownMenuItem>
                  {/* WAWebScheduleMessageButton */}
                  <DropdownMenuItem onSelect={() => (scheduledCount >= 3 ? setScheduleLimit(true) : setScheduling(""))}><CalendarClock /> Schedule message</DropdownMenuItem>
                  {/* WAWebExportChatMenuItem */}
                  <DropdownMenuItem onSelect={() => toast("Exporting chat…")}><FileDown /> Export chat</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => setConfirm({ kind: "clear", chat: active })}><Eraser /> Clear chat</DropdownMenuItem>
                  {active.group ? (
                    <DropdownMenuItem variant="destructive" onSelect={() => setConfirm({ kind: "exit", chat: active })}><LogOut /> Exit group</DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem variant="destructive" onSelect={() => setConfirm({ kind: "block", chat: active })}><Ban /> Block</DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </ChatHeaderActions>
          </ChatHeader>

          {pinned.length > 0 && (() => {
            const pm = messages.find((x) => x.id === pinned[pinned.length - 1])
            return pm ? (
              /* WAWebPinnedMessagesBanner */
              <PinnedMessageBar
                aria-label="Go to message"
                total={pinned.length}
                current={pinned.length - 1}
                onUnpin={() => setPinned((p) => p.filter((x) => x !== pm.id))}
                onClick={() => document.getElementById(`msg-${pm.id}`)?.scrollIntoView({ block: "center", behavior: "smooth" })}
              >
                {previewOf(pm)}
              </PinnedMessageBar>
            ) : null
          })()}
          {active.id === "1" && descBanner && pinned.length === 0 && (
            /* WAWebGroupDescriptionBanner */
            <div className="flex h-12 shrink-0 items-center gap-3 border-b bg-background px-4 text-sm">
              <Info className="size-4 shrink-0 text-muted-foreground" />
              <button type="button" onClick={() => setPanel("info")} className="min-w-0 flex-1 cursor-pointer truncate text-left">
                <span className="font-medium">Group description</span> <span className="text-muted-foreground">· Product team: roadmap, prototypes and releases.</span>
              </button>
              <button type="button" aria-label="Close" onClick={() => setDescBanner(false)} className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"><X className="size-4" /></button>
            </div>
          )}
          <ContextMenu>
          <ContextMenuTrigger asChild>
          <ChatMessages
            ref={scrollRef}
            onScroll={(e) => {
              const el = e.currentTarget
              setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 80)
            }}
          >
            {/* WAWebConversationLoadMoreMessages */}
            {moreLoaded !== "done" && (
              <button
                type="button"
                disabled={moreLoaded === "loading"}
                onClick={() => {
                  setMoreLoaded("loading")
                  setTimeout(() => setMoreLoaded("done"), 900)
                }}
                className="mx-auto my-2 flex cursor-pointer items-center gap-2 rounded-full bg-wa-bubble-system px-3 py-1.5 text-xs text-muted-foreground shadow-wa-bubble disabled:cursor-default"
              >
                {moreLoaded === "loading" ? <><Spinner size={14} /> Loading messages…</> : "Load earlier messages…"}
              </button>
            )}
            {active.id === "7" && (
              /* WAWebConversationSpam: message from someone not in your contacts */
              <SystemMessage className="flex flex-col items-center gap-2">
                <span>The sender won&apos;t see if you read their messages until you reply or add them as a contact.</span>
                <span className="flex gap-2">
                  <Button size="sm" variant="destructive-tonal" onClick={() => setConfirm({ kind: "block", chat: active })}>Block</Button>
                  <Button size="sm" variant="tonal" onClick={() => toast("Contact saved")}>Add contact</Button>
                  <Button size="sm" variant="tonal" onClick={() => setConfirm({ kind: "unknownSafety" })}><ShieldCheck /> Safety tools</Button>
                </span>
              </SystemMessage>
            )}
            {ephemeral[active.id] && ephemeral[active.id] !== "Off" && (
              <SystemMessage>
                <button type="button" className="cursor-pointer" onClick={() => setEphemeralNux(ephemeral[active.id])}>
                  <Timer className="mr-1 inline size-3.5" />
                  {ephemeral[active.id] === "After reading" ? "Messages in this chat will disappear after they're read." : "Disappearing messages are turned on in this chat"}
                </button>
              </SystemMessage>
            )}
            {active.id === "1" && (
              <SystemMessage>
                <button type="button" className="cursor-pointer" onClick={() => setConfirm({ kind: "historyBundle" })}>Pedro shared recent message history</button>
              </SystemMessage>
            )}
            {active.id === "1" && (
              /* WAWebMessageGroupNotification */
              <SystemMessage>
                <button type="button" className="cursor-pointer" onClick={() => setHistoryAdd({ send: true })}>Pedro added Lia. Click to share group history</button>
              </SystemMessage>
            )}
            {active.id === "1" && (
              /* WAWebMembersRemovedAlert */
              <SystemMessage>
                <button type="button" className="cursor-pointer" onClick={() => setConfirm({ kind: "membersRemoved" })}>Members removed</button>
              </SystemMessage>
            )}
            {active.sendBlocked === "admins" && (
              /* WAWebCagEventsAwarenessBanner */
              <SystemMessage>
                <CalendarDays className="mr-1 inline size-3.5" />Create events in announcement groups.
              </SystemMessage>
            )}
            {active.id === "9" && (
              /* WAWebGroupSafetyToolsModal entry */
              <SystemMessage className="flex flex-col items-center gap-2">
                <span>You were added by someone who&apos;s not in your contacts.</span>
                <Button size="sm" variant="tonal" onClick={() => setConfirm({ kind: "safety" })}><ShieldCheck /> Safety tools</Button>
              </SystemMessage>
            )}
            <SystemMessage variant="e2e">
              {active.id === "4"
                ? "WhatsApp uses this secure, official chat to share tips and let you know about new features."
                : active.group
                  ? "Messages you send to this group are secured with end-to-end encryption, which means WhatsApp and third parties can't read them."
                  : "Messages are end-to-end encrypted. No one outside of this chat can read or listen to them."}
            </SystemMessage>
            {active.id === "4" && <SystemMessage>We&apos;ll never ask you for your personal information.</SystemMessage>}
            {active.id === "2" && (
              /* WAWebViewOnceSunset */
              <SystemMessage>
                You received a view once photo. For added privacy, you can only open it on your phone.{" "}
                <button type="button" onClick={() => toast("Learn more")} className="cursor-pointer text-wa-link hover:underline">Learn more</button>
              </SystemMessage>
            )}
            {active.id === "6" && (
              /* WAWebChangeNumberNotificationBanner */
              <SystemMessage className="flex flex-col items-center gap-1">
                <span>{active.name} changed their phone number to a new number.</span>
                <button type="button" onClick={() => toast("Opening chat with the new number")} className="cursor-pointer font-medium text-wa-action-emphasized hover:underline">
                  Message new number
                </button>
              </SystemMessage>
            )}
            {active.group && (
              <GroupContextCard
                className="my-2"
                avatar={<Avatar><AvatarFallback color={getAvatarColor(active.name)}><AvatarGroupIcon /></AvatarFallback></Avatar>}
                title="You created this group"
                subtitle="Group · 3 members"
                note={
                  <>
                    Members can add people or invite them using a link.{" "}
                    <button type="button" className="cursor-pointer hover:underline" onClick={() => setPanel("permissions")}>Edit</button>
                  </>
                }
                actions={
                  <>
                    <Button variant="outline" size="sm" onClick={() => setHistoryAdd({ send: true })}>Add members</Button>
                    <Button variant="outline" size="sm" onClick={() => setPanel("info")}>Group info</Button>
                    <Button variant="outline" size="sm" onClick={() => toast("Invite link copied")}>Invite to group via link</Button>
                  </>
                }
              />
            )}
            <DateDivider>Today</DateDivider>
            <MessageGroup>
              {messages.map((m, i) => {
                const prev = messages[i - 1]
                const first = !prev || prev.from !== m.from
                const outgoing = m.from === "me"
                const direction = outgoing ? "outgoing" : "incoming"
                if (m.kind === "sticker") {
                  return (
                    <div key={m.id} id={`msg-${m.id}`} data-direction={direction} className={outgoing ? "flex justify-end" : active.group ? "flex pl-[38px]" : "flex"}>
                      <StickerMessage src={m.src} time={m.time} status={m.status && <MessageStatus status={m.status} />} />
                    </div>
                  )
                }
                const big = m.kind === "text" && !m.quote ? emojiOnly(m.text) : null
                if (big && big.length <= 3)
                  return (
                    <div key={m.id} id={`msg-${m.id}`} className={`group/row flex items-center gap-2 ${outgoing ? "flex-row-reverse" : ""} ${!outgoing && active.group ? "pl-[38px]" : ""} ${first ? "mt-1.5" : ""}`}>
                      <EmojiMessage emoji={big} meta={<MessageMeta time={m.time} status={m.status} />} />
                      <ReactButton onPick={(e) => react(m.id, e)} onReply={() => setReplyTo(m)} />
                    </div>
                  )
                return (
                  <div
                    key={m.id}
                    id={`msg-${m.id}`}
                    data-selected={msgSelect?.includes(m.id) || undefined}
                    onContextMenuCapture={(e) => {
                      if (!msgSelect) return
                      e.preventDefault()
                      e.stopPropagation()
                      setMsgSelect((sel) => sel && (sel.includes(m.id) ? sel.filter((x) => x !== m.id) : [...sel, m.id]))
                    }}
                    onClickCapture={(e) => {
                      if (!msgSelect) return
                      e.preventDefault()
                      e.stopPropagation()
                      setMsgSelect((sel) => sel && (sel.includes(m.id) ? sel.filter((x) => x !== m.id) : [...sel, m.id]))
                    }}
                    className={`group/row relative flex items-center gap-2 ${outgoing ? "flex-row-reverse" : ""} ${!outgoing && active.group ? "pl-[38px]" : ""} ${msgSelect ? "-mx-[6%] cursor-pointer px-[6%] data-selected:bg-wa-highlight/60" : ""} ${msgSelect && (outgoing || !active.group) ? "pl-[calc(6%+40px)]" : ""} ${msgSelect && !outgoing && active.group ? "pl-[calc(6%+78px)]" : ""} ${m.reactions?.length ? "mb-6" : ""} ${first ? "mt-1.5" : ""}`}
                  >
                    {msgSelect && (
                      /* WAWebMessageSelectCheckbox */
                      <span
                        role="checkbox"
                        aria-checked={msgSelect.includes(m.id)}
                        aria-label="Select message"
                        className="absolute top-1/2 left-4 flex size-[18px] -translate-y-1/2 items-center justify-center rounded-[4px] border-2 border-muted-foreground text-primary-foreground aria-checked:border-primary aria-checked:bg-primary"
                      >
                        {msgSelect.includes(m.id) && <Check className="size-3.5" strokeWidth={3} />}
                      </span>
                    )}
                    <ContextMenu>
                      <ContextMenuTrigger asChild>
                        <MessageBubble direction={direction} tail={first} className="mt-0 max-w-[min(85%,560px)]">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <MessageMenuTrigger />
                            </DropdownMenuTrigger>
                            <MessageMenu message={m} onInfo={() => setPanel({ message: m })} onReply={() => { setReplyTo(m); textareaRef.current?.focus() }} onDelete={() => setMsgSelect([m.id])} onAskAI={() => toast("Connect an assistant to answer questions about this message")} onReact={() => setReactFor(m.id)} onQuickReact={(e) => react(m.id, e)} group={!!active.group} onMessageAuthor={() => { const c = chats.find((x) => x.name.startsWith(m.from)); if (c) setActiveId(c.id); else toast(`Starting chat with ${m.from}`) }} onEdit={() => startEdit(m)} onPin={() => setPinning(m)} onAdminReview={active.group ? () => setConfirm({ kind: "adminReview", message: m }) : undefined} onKeep={() => keep(m.id)} onReport={() => setConfirm({ kind: "reportMessage", message: m })} onForward={() => setForwarding({ message: m, ids: [] })} onSearchWeb={() => m.kind === "text" && setConfirm({ kind: "webSearch", text: m.text })} onViewReplies={messages.some((x) => x.quote?.text === previewOf(m)) ? () => setReplies(m) : undefined} kind="dropdown" />
                          </DropdownMenu>
                          {first && !outgoing && active.group && (
                            <>
                              <MessageAvatar>
                                <Avatar size="xs">
                                  <AvatarFallback color={authorAvatar[m.from] ?? getAvatarColor(m.from)}>{m.from.slice(0, 1)}</AvatarFallback>
                                </Avatar>
                              </MessageAvatar>
                              <MessageAuthor className={authorColors[m.from]}>{m.from}</MessageAuthor>
                            </>
                          )}
                          {m.quote && <MessageQuote author={m.quote.author}>{m.quote.text}</MessageQuote>}
                          <MessageBody message={m} onEventLink={() => {
                            setConfirm({ kind: "eventLink", state: "loading" })
                            setTimeout(() => setConfirm((c) => (c?.kind === "eventLink" ? { kind: "eventLink", state: "gone" } : c)), 1200)
                          }} onLink={(href) => setOpenLink(href)} onVideo={(v) => setPip(v)} onDocIssue={(issue, name) => setConfirm({ kind: "docIssue", issue, name })} onVcard={(name, choose) => (name.includes(" other contacts") ? setConfirm({ kind: "multiVcardError" }) : setVcard({ name, choose }))} rsvp={rsvp} onRsvp={(id, r) => {
                            setRsvp((x) => ({ ...x, [id]: r }))
                            /* WAWebChatLastMsg: RSVP preview in the chat list */
                            if (m.kind === "event") updateChat(active.id, { preview: `${r === "going" ? "Going to" : r === "maybe" ? "Maybe going to" : "Not going to"} ${m.title}`, previewStatus: undefined })
                          }} onQuarantined={() => setQuarantine(true)} onVote={(opt) => (m.kind === "poll" && updateChat(active.id, { preview: `You voted in: ${m.question}`, previewStatus: undefined }), setMessages((ms) => ms.map((x) => x.id === m.id && x.kind === "poll" ? { ...x, selected: [opt], options: x.options.map((o) => ({ ...o, votes: o.votes + (o.id === opt ? 1 : 0) - (x.selected.includes(o.id) ? 1 : 0) })) } : x)))} />
                          {m.reactions && m.reactions.length > 0 && (
                            <Popover>
                              <PopoverTrigger asChild>
                                <MessageReactions count={m.reactions.length}>{m.reactions.slice(0, 3).join("")}</MessageReactions>
                              </PopoverTrigger>
                              <PopoverContent align={outgoing ? "end" : "start"} className="w-auto p-0">
                                <ReactionDetails
                                  reactors={m.reactions.map((e, i) => {
                                    const name = i === m.reactions!.length - 1 && myReactions.has(`${m.id}:${e}`) ? "You" : (["Ana", "Pedro", "Carla"][i] ?? "Ana")
                                    return {
                                      id: `${i}`,
                                      emoji: e,
                                      name,
                                      self: name === "You",
                                      avatar: <Avatar size="sm"><AvatarFallback color={authorAvatar[name] ?? getAvatarColor(name)}>{name[0]}</AvatarFallback></Avatar>,
                                    }
                                  })}
                                  onRemove={(r) => react(m.id, r.emoji)}
                                />
                              </PopoverContent>
                            </Popover>
                          )}
                        </MessageBubble>
                      </ContextMenuTrigger>
                      <MessageMenu message={m} onInfo={() => setPanel({ message: m })} onReply={() => { setReplyTo(m); textareaRef.current?.focus() }} onDelete={() => setMsgSelect([m.id])} onAskAI={() => toast("Connect an assistant to answer questions about this message")} onReact={() => setReactFor(m.id)} onQuickReact={(e) => react(m.id, e)} group={!!active.group} onMessageAuthor={() => { const c = chats.find((x) => x.name.startsWith(m.from)); if (c) setActiveId(c.id); else toast(`Starting chat with ${m.from}`) }} onEdit={() => startEdit(m)} onPin={() => setPinning(m)} onAdminReview={active.group ? () => setConfirm({ kind: "adminReview", message: m }) : undefined} onKeep={() => keep(m.id)} onReport={() => setConfirm({ kind: "reportMessage", message: m })} onForward={() => setForwarding({ message: m, ids: [] })} onSearchWeb={() => m.kind === "text" && setConfirm({ kind: "webSearch", text: m.text })} onViewReplies={messages.some((x) => x.quote?.text === previewOf(m)) ? () => setReplies(m) : undefined} kind="context" />
                    </ContextMenu>
                    {!m.revoked && <ReactButton onPick={(e) => react(m.id, e)} onReply={() => setReplyTo(m)} />}
                  </div>
                )
              })}
              <TypingIndicator
                className="mt-1.5"
                avatar={
                  active.group ? (
                    // Group chats show who is typing, like the sender photo on messages.
                    <Avatar size="xs">
                      <AvatarFallback color={authorAvatar.Ana}>A</AvatarFallback>
                    </Avatar>
                  ) : undefined
                }
              />
            </MessageGroup>
          </ChatMessages>
          </ContextMenuTrigger>
          {/* WAWebConversationPanelContextMenu (right click on empty space) */}
          <ContextMenuContent>
            <ContextMenuItem onSelect={() => setPanel("info")}><Info /> {active.group ? "Group info" : "Contact info"}</ContextMenuItem>
            <ContextMenuItem onSelect={() => setPanel("search")}><Search /> Search</ContextMenuItem>
            <ContextMenuItem onSelect={() => setMsgSelect([])}><SquareCheck /> Select messages</ContextMenuItem>
            {active.muted ? (
              <ContextMenuItem onSelect={() => updateChat(active.id, { muted: false })}><BellOff /> Unmute notifications</ContextMenuItem>
            ) : (
              <ContextMenuSub>
                <ContextMenuSubTrigger><BellOff /> Mute notifications</ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  {["8 hours", "1 week", "Always"].map((d) => (
                    <ContextMenuItem key={d} onSelect={() => { updateChat(active.id, { muted: true }); toast(`Muted for ${d.toLowerCase()}`) }}>{d}</ContextMenuItem>
                  ))}
                </ContextMenuSubContent>
              </ContextMenuSub>
            )}
            <ContextMenuItem onSelect={() => { updateChat(active.id, { locked: true }); setChatClosed(true); toast("Chat locked") }}><LockKeyhole /> Lock chat</ContextMenuItem>
            <ContextMenuItem onSelect={() => setPanel("theme")}><Palette /> Chat theme</ContextMenuItem>
            <ContextMenuItem onSelect={() => updateChat(active.id, { pinned: !active.pinned })}><Heart /> {active.pinned ? "Remove from Favorites" : "Add to Favorites"}</ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger><ListPlus /> Add to list</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                {lists.map((l) => (
                  <ContextMenuItem key={l.id} onSelect={() => { setLists((ls) => ls.map((x) => (x.id === l.id ? { ...x, chatIds: [...new Set([...x.chatIds, active.id])] } : x))); toast(`Added to ${l.name}`) }}>{l.name}</ContextMenuItem>
                ))}
                <ContextMenuSeparator />
                <ContextMenuItem onSelect={() => setListEdit({ id: "", name: "" })}><Plus /> New list</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuItem onSelect={() => setChatClosed(true)}><CircleX /> Close chat</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem onSelect={() => setConfirm({ kind: "clear", chat: active })}><CircleMinus /> Clear chat</ContextMenuItem>
            {active.group ? (
              <ContextMenuItem onSelect={() => setConfirm({ kind: "exit", chat: active })}><LogOut /> Exit group</ContextMenuItem>
            ) : (
              <>
                <ContextMenuItem onSelect={() => setConfirm({ kind: "block", chat: active })}><Ban /> Block</ContextMenuItem>
                <ContextMenuItem onSelect={() => setConfirm({ kind: "deleteChat", chat: active })}><Trash2 /> Delete chat</ContextMenuItem>
              </>
            )}
          </ContextMenuContent>
          </ContextMenu>

          {!atBottom && <ScrollToBottom unread={2} onClick={() => scrollToEnd(true)} />}
          {active.group && active.id === "1" && !atBottom && (
            /* WAWebGroupCatchUpButton */
            <button
              type="button"
              aria-label="Scroll to mentions"
              onClick={() => scrollToEnd(true)}
              className="absolute right-5 bottom-[136px] z-10 flex size-[42px] cursor-pointer items-center justify-center rounded-full bg-background text-primary shadow-wa-floating"
            >
              <AtSign className="size-5" />
            </button>
          )}

          {active.id === "4" && (
            /* WAWebJumpToButtons (cart) */
            <Button variant="tonal" size="sm" className="absolute right-5 bottom-[136px] z-10 shadow-wa-floating" onClick={() => setCartOpen(true)}>
              <ShoppingCart /> View cart
            </Button>
          )}
          {msgSelect ? (
            /* WAWebSelectModeFooter */
            <div role="toolbar" aria-label="Selected messages" className="flex h-[62px] shrink-0 items-center gap-2 bg-background px-4">
              <Button variant="ghost" size="icon" aria-label="Cancel selection" onClick={() => setMsgSelect(null)}><X /></Button>
              <span className="flex-1 text-base">{msgSelect.length} selected</span>
              <Button variant="ghost" size="icon" aria-label="Star" disabled={!msgSelect.length} onClick={() => { toast(`${msgSelect.length} starred`); setMsgSelect(null) }}><Star /></Button>
              <Button variant="ghost" size="icon" aria-label="Copy" disabled={!msgSelect.length} onClick={() => {
                const t = messages.filter((x) => msgSelect.includes(x.id)).map((x) => (x.kind === "text" ? x.text : previewOf(x))).join("\n")
                void navigator.clipboard?.writeText(t)
                toast("Messages copied")
              }}><Copy /></Button>
              <Button variant="ghost" size="icon" aria-label="Forward" disabled={!msgSelect.length} onClick={() => { const first = messages.find((x) => msgSelect.includes(x.id)); if (first) setForwarding({ message: first, ids: [] }); setMsgSelect(null) }}><Forward /></Button>
              <Button variant="ghost" size="icon" aria-label="Delete" disabled={!msgSelect.length} onClick={() => setConfirm({ kind: "deleteMessages", ids: msgSelect })}><Trash2 /></Button>
            </div>
          ) : active.sendBlocked ? (
            <ComposerNotice
              action={
                active.sendBlocked === "admins" ? (
                  <Button variant="tonal" size="sm" onClick={() => toast("Opening a chat with a group admin")}>Message admin</Button>
                ) : active.sendBlocked === "suspended" ? (
                  <Button variant="tonal" size="sm" onClick={() => toast("Review requested")}>Request review</Button>
                ) : null
              }
            >
              {active.sendBlocked === "admins"
                ? "Only admins can send messages"
                : active.sendBlocked === "left"
                  ? "You can't send messages to this group because you're no longer a member."
                  : "This group was suspended for violating WhatsApp's Terms of Service."}
            </ComposerNotice>
          ) : recording ? (
            <AudioRecorder
              seconds={recording.seconds}
              levels={recording.levels}
              paused={recording.paused}
              previewing={recording.preview != null}
              progress={recording.preview ?? 0}
              viewOnce={recording.viewOnce}
              onViewOnceChange={(viewOnce) => setRecording((r) => r && { ...r, viewOnce })}
              onPreviewToggle={() => setRecording((r) => r && { ...r, preview: r.preview == null ? 0 : undefined })}
              onPauseToggle={() => setRecording((r) => r && { ...r, paused: !r.paused, preview: undefined })}
              onDiscard={() => setRecording(null)}
              onSend={() => {
                if (recording.viewOnce) send({ kind: "viewOnce", media: "voice" })
                else send({ kind: "voice", duration: Math.max(1, Math.round(recording.seconds)) })
                setRecording(null)
              }}
            />
          ) : (
            <>
            {active.group && /(^|\s)@\w*$/.test(draft) && (
              /* Group mentions with WAWebMentionAllNuxModal's "Mention all" row */
              <MentionSuggestions
                items={[
                  { id: "all", name: "Mention all", subtitle: "Notify everyone, even if they muted the group in notification settings", avatar: <span className="flex size-10 items-center justify-center rounded-full bg-wa-wash"><AtSign className="size-5" /></span> },
                  ...["Ana", "Pedro"].map((n) => ({ id: n, name: n, avatar: <Avatar size="md"><AvatarFallback color={getAvatarColor(n)}>{n[0]}</AvatarFallback></Avatar> })),
                ]}
                onSelect={(m) => setDraft((d) => d.replace(/@\w*$/, `@${m.id === "all" ? "all" : m.name} `))}
              />
            )}
            <Composer
              maxLength={65536}
              onSchedule={(v) => (scheduledCount >= 3 ? setScheduleLimit(true) : setScheduling(v))}
              value={draft}
              onValueChange={setDraft}
              textareaRef={textareaRef}
              emojiOpen={trayOpen}
              onEmoji={() => setTrayOpen((o) => !o)}
              onVoice={() => setRecording({ seconds: 0, levels: [], paused: false })}
              onSend={(text) => {
                const url = text.match(/https?:\/\/\S+/)?.[0]
                if (url) send({ kind: "link", text, url, title: new URL(url).hostname, description: "Link preview" })
                else send({ kind: "text", text })
              }}
              renderAttach={(btn) => (
                <AttachMenu
                  onSelect={(opt) => {
                    if (opt === "poll" || opt === "quiz") {
                      setPollVariant(opt)
                      setPollOpen(true)
                    } else if (opt === "media") {
                      setMedia(["#1daa61", "#5e47de", "#c4532d"].map((c, i) => ({
                        id: `media${i}`,
                        type: "image" as const,
                        src: svgData(`<rect width="100%" height="100%" fill="${c}"/><circle cx="80" cy="64" r="22" fill="white" opacity=".5"/><path d="M0 160 60 96l40 40 20-20 40 44Z" fill="white" opacity=".35"/>`, 320, 240),
                      })))
                    } else if (opt === "contact") {
                      setContactsOpen(true)
                    } else if (opt === "document") {
                      send({ kind: "document", name: "Report.xlsx", size: "84 kB" })
                    } else {
                      toast(`${opt[0].toUpperCase()}${opt.slice(1)} picker would open here`)
                    }
                  }}
                >
                  {btn}
                </AttachMenu>
              )}
              above={
                replyTo && (
                  <ReplyPreview
                    author={replyTo.from === "me" ? "You" : replyTo.from}
                    authorClassName={replyTo.from === "me" ? "text-wa-action-emphasized" : authorColors[replyTo.from]}
                    onClose={() => setReplyTo(null)}
                  >
                    {previewOf(replyTo)}
                  </ReplyPreview>
                )
              }
            />
            </>
          )}

          {media && (
            <div className="absolute inset-0 z-20">
              <MediaComposer
                items={media}
                onItemsChange={setMedia}
                onClose={() => setMedia(null)}
                onAdd={() => toast("File picker would open here")}
                onTool={(t) => toast(`${t[0].toUpperCase()}${t.slice(1)} tool would open here`)}
                onSchedule={() => toast("Schedule message would open here")}
                onSend={(items) => {
                  // 4+ photos are grouped into an album, like the real client.
                  if (items.length >= 4) send({ kind: "album", images: items.map((it) => ({ id: it.id, src: it.src })) })
                  else for (const it of items) send({ kind: "image", src: it.src, caption: it.caption })
                  setMedia(null)
                }}
              />
            </div>
          )}

          {trayOpen && !recording && (
            <ExpressionPanel
              variant="floating"
              onClose={() => setTrayOpen(false)}
              anchor={expressionsAnchor}
              className="absolute bottom-[76px] left-4 z-30 h-[540px] max-h-[calc(100%-96px)] w-[min(560px,calc(100vw-1rem))]"
              emoji={<EmojiPicker className="min-h-0 h-full" toneButton={false} onSelect={insertEmoji} />}
              gif={
                <GifPicker
                  className="h-full"
                  gifs={demoGifs}
                  attribution="Demo GIFs — connect Tenor or Giphy via onSearch"
                  onSelect={(g) => {
                    send({ kind: "image", src: g.src, gif: true })
                    setTrayOpen(false)
                  }}
                />
              }
              sticker={
                <StickerPicker
                  className="h-full"
                  searchPlaceholder="Search stickers via WhatsApp and GIPHY"
                  packs={stickerPacks}
                  favorites={stickerPacks[0].stickers.slice(0, 2)}
                  onCopy={() => toast("Sticker image copied")}
                  onStoreSearch={(q) => toast(`Searching the sticker store for “${q}”`)}
                  onCreate={() => toast("Sticker maker would open here")}
                  onSelect={(s) => send({ kind: "sticker", src: s.src })}
                />
              }
            />
          )}
        </ChatPanel>
        )}

        {panel === "media" && (
          /* WAWebMediaGalleryView with WAWebMediaHubEmptyGalleryEntryPoint */
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <SidePanel>
              <SidePanelHeader title="Media, links and docs" onClose={() => setPanel("info")} />
              <Tabs defaultValue="media" className="min-h-0 flex-1">
                <TabsList className="mx-4">
                  <TabsTrigger value="media">Media</TabsTrigger>
                  <TabsTrigger value="docs">Docs</TabsTrigger>
                  <TabsTrigger value="links">Links</TabsTrigger>
                </TabsList>
                {(["media", "docs", "links"] as const).map((t) => (
                  <TabsContent key={t} value={t}>
                    <MediaGalleryEmpty tab={t} onViewAll={() => toast("Opening media from all chats")} />
                  </TabsContent>
                ))}
              </Tabs>
            </SidePanel>
          </div>
        )}
        {panel === "search" && (
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <SidePanel>
              <SidePanelHeader title="Search messages" onClose={() => setPanel(null)} />
              <ChatSearch
                title={active.name}
                query={searchQuery}
                onQueryChange={setSearchQuery}
                onPickDate={() => toast("Date picker would open here")}
                recent={recentSearches}
                onClearRecent={() => setRecentSearches([])}
                results={messages
                  .filter((m): m is Extract<Message, { kind: "text" }> => m.kind === "text" && m.text.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((m): SearchHit => ({ id: m.id, date: `Today ${m.time}`, text: m.text, author: m.from === "me" ? "You" : m.from }))}
                onSelect={() => setPanel(null)}
              />
            </SidePanel>
          </div>
        )}

        {panel && typeof panel === "object" && (
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <MessageInfo onClose={() => setPanel(null)}>
              <MessageInfoPreview>
                <MessageBubble direction="outgoing" tail>
                  <MessageContent time={panel.message.time} status={panel.message.status}>{previewOf(panel.message)}</MessageContent>
                </MessageBubble>
              </MessageInfoPreview>
              {active.group ? (
                <MessageInfoSection status="read" title="Read by">
                  <MessageInfoItem avatar={<Avatar><AvatarFallback color="pink">AN</AvatarFallback></Avatar>} name="Ana" time={`Today at ${panel.message.time}`} />
                  <MessageInfoItem avatar={<Avatar><AvatarFallback color="cobalt">PE</AvatarFallback></Avatar>} name="Pedro" time={`Today at ${panel.message.time}`} />
                  <MessageInfoItem avatar={<Avatar><AvatarFallback color="teal" /></Avatar>} name="~ Rafa" time={`Today at ${panel.message.time}`} trailing="+55 11 90000-0000" />
                </MessageInfoSection>
              ) : (
                <>
                  <MessageInfoSection status="read" title="Read">
                    <MessageInfoTime>Today at {panel.message.time}</MessageInfoTime>
                  </MessageInfoSection>
                  <MessageInfoSection status="delivered" title="Delivered">
                    <MessageInfoTime>Today at {panel.message.time}</MessageInfoTime>
                  </MessageInfoSection>
                </>
              )}
            </MessageInfo>
          </div>
        )}

        {panel === "theme" && (
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <ChatThemeDrawer
              value={themes[active.id] ?? DEFAULT_CHAT_THEME}
              onValueChange={(v) => setThemes((t) => ({ ...t, [active.id]: v }))}
              onClose={() => setPanel("info")}
            />
          </div>
        )}

        {panel === "permissions" && (
          /* WAWebNewGroupPermissionsSettings */
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <SidePanel>
              <SidePanelHeader title="Group permissions" variant="back" onClose={() => setPanel("info")} />
              <SidePanelBody>
                <SidePanelSection>
                  {active.id === "9" && (
                    /* WAWebMultiSelectDdm */
                    <p role="note" className="mx-6 mb-2 rounded-lg bg-wa-wash px-3 py-2 text-sm">You can&apos;t edit group settings</p>
                  )}
                  <p className="px-6 pt-2 pb-1 text-sm text-muted-foreground">Members can:</p>
                  <List>
                    {([
                      ["editSettings", "Edit group settings", "This includes the name, icon, description, disappearing message timer, and the ability to pin, keep or unkeep messages."],
                      ["sendMessages", "Send new messages", undefined],
                      ["addMembers", "Add other members", undefined],
                      ["inviteLink", "Invite via link", undefined],
                    ] as const).map(([k, t, d]) => (
                      <ListItem key={k} asChild>
                        <label>
                          <ListItemContent>
                            <ListItemTitle>{t}</ListItemTitle>
                            {d && <ListItemDescription>{d}</ListItemDescription>}
                          </ListItemContent>
                          <Switch checked={perms[k]} onCheckedChange={(v) => setPerms((p) => ({ ...p, [k]: v }))} />
                        </label>
                      </ListItem>
                    ))}
                  </List>
                </SidePanelSection>
                <SidePanelSection>
                  <p className="px-6 pt-2 pb-1 text-sm text-muted-foreground">Admins can:</p>
                  <List>
                    <ListItem asChild>
                      <label>
                        <ListItemContent>
                          <ListItemTitle>Approve new members</ListItemTitle>
                          <ListItemDescription>
                            When turned on, admins must approve anyone who wants to join this group.{" "}
                            <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">Learn more</a>
                          </ListItemDescription>
                        </ListItemContent>
                        <Switch checked={perms.approve} onCheckedChange={(v) => (v ? setPerms((p) => ({ ...p, approve: true })) : setApproveConfirm(true))} />
                      </label>
                    </ListItem>
                    {perms.approve && (
                      /* WAWebGroupMembershipFormPermissionsRowText */
                      <ListItem onClick={() => setMembershipQs((v) => !v)}>
                        <ListItemContent>
                          <ListItemTitle>Membership questions</ListItemTitle>
                          <ListItemDescription>{membershipQs ? "Membership questions on" : "Off"}</ListItemDescription>
                        </ListItemContent>
                        <ListItemTrailing chevron />
                      </ListItem>
                    )}
                    {/* WAWebExistingGroupPermissionsContent / WAWebGroupAdminSelection */}
                    <ListItem onClick={() => toast("Edit group admins")}>
                      <ListItemContent><ListItemTitle>Edit group admins</ListItemTitle></ListItemContent>
                      <ListItemTrailing chevron />
                    </ListItem>
                  </List>
                </SidePanelSection>
                <SidePanelSection>
                  <List>
                    <ListItem asChild>
                      <label>
                        <ListItemContent>
                          <ListItemTitle>Send message history</ListItemTitle>
                          <ListItemDescription>Past messages can be sent to new members.</ListItemDescription>
                        </ListItemContent>
                        <Switch checked={perms.history} onCheckedChange={(v) => setPerms((p) => ({ ...p, history: v }))} />
                      </label>
                    </ListItem>
                  </List>
                </SidePanelSection>
              </SidePanelBody>
            </SidePanel>
          </div>
        )}
        {panel === "info" && editContact && (
          /* WAWebContactEditDrawer */
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <SidePanel>
              <SidePanelHeader title="Edit contact" variant="back" onClose={() => setEditContact(null)} />
              <SidePanelBody className="gap-5 px-6 py-4">
                <Input aria-label="Name" value={editContact.name} onChange={(e) => setEditContact({ ...editContact, name: e.target.value })} />
                {editContact.phone ? (
                  <div className="flex items-center gap-2">
                    <Input aria-label="Phone" value={editContact.phone} onChange={(e) => setEditContact({ ...editContact, phone: e.target.value })} />
                    {/* WAWebContactEditDrawerLayoutV2 */}
                    <Button variant="ghost" size="icon" aria-label="Remove phone number" onClick={() => setEditContact({ ...editContact, phone: "" })}><X /></Button>
                  </div>
                ) : (
                  <Button variant="ghost" className="self-start" onClick={() => setEditContact({ ...editContact, phone: "+55 " })}><Plus /> Add phone number</Button>
                )}
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <span className="flex flex-col">
                    <span className="text-[15px]">Sync contact to phone</span>
                    <span className="text-sm text-muted-foreground">This contact will be added to your phone&apos;s address book.</span>
                  </span>
                  <Switch checked={editContact.sync} onCheckedChange={(v) => setEditContact({ ...editContact, sync: v })} />
                </label>
                <Button
                  className="self-center"
                  disabled={!editContact.name.trim()}
                  onClick={() => {
                    updateChat(active.id, { name: editContact.name.trim() })
                    setEditContact(null)
                    toast("Contact updated")
                  }}
                >
                  Save
                </Button>
                <Button
                  variant="destructive-tonal"
                  className="self-center"
                  onClick={() => {
                    // Demo: Fastwa Support can't be deleted from here.
                    if (active.id === "4") return toast.error("Couldn't delete contact. Try again later.")
                    setEditContact(null)
                    toast("Contact deleted")
                  }}
                >
                  Delete contact
                </Button>
              </SidePanelBody>
            </SidePanel>
          </div>
        )}
        {panel === "info" && !editContact && (
          <div className="w-[clamp(300px,30%,420px)] shrink-0">
            <SidePanel>
              <SidePanelHeader title={active.group ? "Group info" : "Contact info"} onClose={() => setPanel(null)} />
              <SidePanelBody>
                <SidePanelSection>
                  <SidePanelProfile
                    avatar={
                      /* WAWebDetailImage */
                      <Avatar size="xl" className="relative size-[160px]" aria-label={active.id === "2" ? "Profile picture, text status emoji set" : "Profile picture"}>
                        <AvatarFallback color={getAvatarColor(active.name)}>{active.group ? <AvatarGroupIcon /> : initials(active.name)}</AvatarFallback>
                        {active.id === "2" && <span aria-hidden className="absolute right-1 bottom-1 flex size-10 items-center justify-center rounded-full bg-background text-xl shadow-wa-bubble">🗓️</span>}
                      </Avatar>
                    }
                    title={
                      active.group && editingSubject !== null ? (
                        /* WAWebGroupInfoSubjectInput */
                        <form
                          className="flex flex-col items-center gap-1"
                          onSubmit={(e) => {
                            e.preventDefault()
                            if (!editingSubject.trim()) return
                            updateChat(active.id, { name: editingSubject.trim() })
                            setEditingSubject(null)
                          }}
                        >
                          <Input aria-label="group subject" autoFocus maxLength={100} value={editingSubject} onChange={(e) => setEditingSubject(e.target.value)} className="text-center text-xl" />
                          {!editingSubject.trim() && <span role="alert" className="text-sm text-destructive">Group subject can&apos;t be empty</span>}
                        </form>
                      ) : active.group ? (
                        <button type="button" className="cursor-pointer hover:underline" onClick={() => setEditingSubject(active.name)}>{active.name || "Unknown subject"}</button>
                      ) : (
                        active.name
                      )
                    }
                    subtitle={
                      active.group ? (
                        <>
                          Group · 3 members
                          {/* WAWebGroupInfoCreatedBySection */}
                          <span className="block text-sm">Created by you, 12/03/2025</span>
                        </>
                      ) : (
                        <>
                          +55 11 90000-0000
                          {/* WAWebChatInfoPhoneNumberVisibilityIndicator */}
                          <button type="button" onClick={() => setConfirm({ kind: "sharePhone", chat: active })} className="mx-auto mt-1 flex cursor-pointer items-center gap-1 text-xs hover:underline">
                            <Phone className="size-3.5" />
                            {active.id === "7" ? "This chat has added privacy for your phone number. Click to learn more." : "Your phone number is visible in this chat. Click to learn more."}
                          </button>
                        </>
                      )
                    }
                  >
                    <ActionTile variant="outline" icon={<Phone />} label="Voice" />
                    <ActionTile variant="outline" icon={<Video />} label="Video" />
                    <ActionTile variant="outline" icon={<Search />} label="Search" onClick={() => setPanel("search")} />
                    {!active.group && <ActionTile variant="outline" icon={<Pencil />} label="Edit" onClick={() => setEditContact({ name: active.name, phone: "+55 11 90000-0000", sync: true })} />}
                  </SidePanelProfile>
                </SidePanelSection>
                {active.id === "2" && (
                  /* WAWebContactInfoLinkedSocialAccounts */
                  <SidePanelSection>
                    <List>
                      <ListItem onClick={() => toast("Opening Instagram")}>
                        <ListItemIcon><AtSign /></ListItemIcon>
                        <ListItemContent><ListItemTitle>@marina.costa</ListItemTitle><ListItemDescription>Instagram</ListItemDescription></ListItemContent>
                      </ListItem>
                      <ListItem onClick={() => toast("Opening Facebook")}>
                        <ListItemIcon><UserRound /></ListItemIcon>
                        <ListItemContent><ListItemTitle>Marina Costa</ListItemTitle><ListItemDescription>Facebook</ListItemDescription></ListItemContent>
                      </ListItem>
                    </List>
                    <p className="px-6 pb-2 text-xs text-muted-foreground">Facebook and Instagram usernames can only be edited from the app on your phone.</p>
                  </SidePanelSection>
                )}
                <SidePanelSection>
                  <List>
                    <ListItem onClick={() => setPanel("media")}>
                      <ListItemContent>
                        <ListItemTitle>Media, links and docs</ListItemTitle>
                      </ListItemContent>
                      <ListItemTrailing chevron>12</ListItemTrailing>
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><Star /></ListItemIcon>
                      <ListItemContent><ListItemTitle>Starred messages</ListItemTitle></ListItemContent>
                      <ListItemTrailing chevron />
                    </ListItem>
                    <ListItem onClick={() => setLimitSharing((v) => !v)}>
                      <ListItemIcon><ShieldCheck /></ListItemIcon>
                      <ListItemContent>
                        <ListItemTitle>Advanced chat privacy</ListItemTitle>
                        <ListItemDescription>{limitSharing ? "On" : "Off"}</ListItemDescription>
                      </ListItemContent>
                    </ListItem>
                    {active.group && (
                      /* WAWebGroupInviteLinkDrawer actions */
                      <>
                        <ListItem onClick={() => navigator.share ? navigator.share({ url: "https://chat.whatsapp.com/demo" }).catch(() => undefined) : toast("Send link via WhatsApp")}>
                          <ListItemIcon><Link2 /></ListItemIcon>
                          <ListItemContent><ListItemTitle>Send link via WhatsApp</ListItemTitle></ListItemContent>
                        </ListItem>
                        <ListItem onClick={() => setConfirm({ kind: "resetLink" })}>
                          <ListItemIcon><RefreshCw /></ListItemIcon>
                          <ListItemContent><ListItemTitle>Reset link</ListItemTitle></ListItemContent>
                        </ListItem>
                      </>
                    )}
                    {active.id === "9" && (
                      <ListItem onClick={() => setConfirm({ kind: "capiAbout" })}>
                        <ListItemIcon><Info /></ListItemIcon>
                        <ListItemContent><ListItemTitle>About your messages with this group</ListItemTitle></ListItemContent>
                      </ListItem>
                    )}
                    {active.group && (
                      <ListItem onClick={() => setPanel("permissions")}>
                        <ListItemIcon><Settings2 /></ListItemIcon>
                        <ListItemContent><ListItemTitle>Group permissions</ListItemTitle></ListItemContent>
                        <ListItemTrailing chevron />
                      </ListItem>
                    )}
                    {active.group && (
                      /* WAWebMemberLabelComponents */
                      <ListItem onClick={() => setTagDraft(memberTag)}>
                        <ListItemIcon><Tag /></ListItemIcon>
                        <ListItemContent>
                          <ListItemTitle>{memberTag ? "Member tag" : "Add member tag"}</ListItemTitle>
                          {memberTag && <ListItemDescription>{memberTag}</ListItemDescription>}
                        </ListItemContent>
                        <ListItemTrailing chevron />
                      </ListItem>
                    )}
                    <ListItem onClick={() => setPanel("theme")}>
                      <ListItemIcon><ChatThemeSwatch color={(themes[active.id] ?? DEFAULT_CHAT_THEME).bubble} className="size-6" /></ListItemIcon>
                      <ListItemContent><ListItemTitle>Chat theme</ListItemTitle></ListItemContent>
                      <ListItemTrailing chevron />
                    </ListItem>
                    <ListItem interactive={false}>
                      <ListItemIcon><BellOff /></ListItemIcon>
                      <ListItemContent>
                        <ListItemTitle>Mute notifications</ListItemTitle>
                      </ListItemContent>
                      {/* WAWebMuteRow: unmuting asks first */}
                      <Switch checked={!!active.muted} onCheckedChange={(v) => (v ? updateChat(active.id, { muted: true }) : setUnmuteAsk(true))} />
                    </ListItem>
                  </List>
                </SidePanelSection>
                <SidePanelSection>
                  <div className="px-4 pb-2">
                    <Alert variant="info" className="cursor-pointer" onClick={() => setE2eOpen(true)}>
                      <Smile />
                      <AlertContent>
                        <AlertTitle>Encryption</AlertTitle>
                        <AlertDescription>Messages are end-to-end encrypted. Click to verify.</AlertDescription>
                      </AlertContent>
                    </Alert>
                  </div>
                </SidePanelSection>
                <SidePanelSection>
                  <List>
                    {!active.group && active.id === "7" && (
                      /* WAWebContactInfoCard */
                      <p className="px-6 py-3 text-sm text-muted-foreground">No common groups</p>
                    )}
                    {!active.group && (
                      <ListItem destructive onClick={() => setConfirm(active.id === "4" ? { kind: "psaBlock" } : { kind: "block", chat: active })}>
                        <ListItemIcon><Ban /></ListItemIcon>
                        <ListItemContent><ListItemTitle>Block {active.name}</ListItemTitle></ListItemContent>
                      </ListItem>
                    )}
                    <ListItem destructive onClick={() => setConfirm({ kind: "report", chat: active })}>
                      <ListItemIcon><ThumbsDown /></ListItemIcon>
                      <ListItemContent>
                        <ListItemTitle>Report {active.name}</ListItemTitle>
                        <ListItemDescription>The last 5 messages will be forwarded</ListItemDescription>
                      </ListItemContent>
                    </ListItem>
                    {!active.group && (
                      /* WAWebDeleteContactPopup */
                      <ListItem destructive onClick={() => setConfirm({ kind: "deleteContact", chat: active })}>
                        <ListItemIcon><UserX /></ListItemIcon>
                        <ListItemContent><ListItemTitle>Delete contact</ListItemTitle></ListItemContent>
                      </ListItem>
                    )}
                    <ListItem destructive onClick={() => setConfirm({ kind: "deleteChat", chat: active })}>
                      <ListItemIcon><Trash2 /></ListItemIcon>
                      <ListItemContent><ListItemTitle>{active.group ? "Exit group" : "Delete chat"}</ListItemTitle></ListItemContent>
                    </ListItem>
                  </List>
                </SidePanelSection>
              </SidePanelBody>
            </SidePanel>
          </div>
        )}

        <PollComposer variant={pollVariant}
          open={pollOpen}
          onOpenChange={setPollOpen}
          onSubmit={(p) =>
            send({
              kind: "poll",
              question: p.question,
              selected: [],
              options: p.options.map((label, i) => ({ id: String(i), label, votes: 0 })),
            })
          }
        />
        <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
        {/* WAWebGroupSettingsConfirmationContent */}
      <Dialog open={approveConfirm} onOpenChange={setApproveConfirm}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Approve all pending requests to join this group?</DialogTitle>
            <DialogDescription>If this setting is turned off, all pending requests to join this group will be approved.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                setPerms((p) => ({ ...p, approve: false }))
                setApproveConfirm(false)
              }}
            >
              Turn off
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebPrivacyNarrativeE2ESummary */}
      <Dialog open={e2eOpen} onOpenChange={setE2eOpen}>
        <DialogContent className="sm:max-w-[420px]">
          <div className="mx-auto mt-4 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
            <Lock className="size-8" />
          </div>
          <DialogHeader className="items-center text-center">
            {active.id === "4" && <p className="text-sm">WhatsApp secures your conversations with end-to-end encryption.</p>}
            <DialogTitle>{active.group ? "Your chats and calls are private" : "Your chat is private"}</DialogTitle>
            <DialogDescription>
              End-to-end encryption keeps your personal messages and calls between you and the people you choose. No one outside of the chat, not
              even WhatsApp, can read, listen to, or share them. This includes your:
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-3 py-1 text-sm">
            {[
              [MessageSquareText, "Text and voice messages"],
              [Phone, "Audio and video calls"],
              [Paperclip, "Photos, videos and documents"],
              [MapPin, "Location sharing"],
              [CircleDashed, "Statuses"],
            ].map(([Icon, t]) => {
              const I = Icon as typeof Phone
              return (
                <li key={t as string} className="flex items-center gap-3"><I className="size-5 text-muted-foreground" />{t as string}</li>
              )
            })}
          </ul>
          <DialogFooter className="sm:justify-between">
            <Button variant="borderless" onClick={() => toast("Help article would open here")}>Learn more</Button>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={lockCode !== null}
        onOpenChange={(o) => {
          if (!o) setLockCode(null)
          setLockError(false)
        }}
      >
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Enter your secret code</DialogTitle>
          </DialogHeader>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              if (lockCode === "1234") {
                setLockCode(null)
                setShowLocked(true)
              } else setLockError(true)
            }}
          >
            <Input
              type="password"
              aria-label="Secret code"
              placeholder="Secret code"
              aria-invalid={lockError || undefined}
              value={lockCode ?? ""}
              onChange={(e) => {
                setLockCode(e.target.value)
                setLockError(false)
              }}
            />
            {lockError && <p className="text-sm text-wa-negative-emphasized">That&apos;s not the right secret code. Try again.</p>}
            <DialogFooter className="pt-2">
              <Button type="submit" disabled={!lockCode}>Unlock chat</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog
        open={confirm !== null}
        onOpenChange={(o) => {
          if (!o) setConfirm(null)
          setReportToo(false)
        }}
      >
        <DialogContent className={confirm?.kind === "deleteMessages" ? "rounded-3xl sm:max-w-[300px]" : "sm:max-w-[440px]"}>
          {confirm?.kind === "block" && (
            /* WAWebBlockContactDialogV2 */
            <>
              <DialogHeader>
                <DialogTitle>Block {confirm.chat.name}?</DialogTitle>
                <DialogDescription>This person won&apos;t be able to message or call you. They won&apos;t know you blocked or reported them.</DialogDescription>
              </DialogHeader>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox checked={reportToo} onCheckedChange={(v) => setReportToo(!!v)} />
                <span>
                  Report to WhatsApp
                  {reportToo && <span className="block text-muted-foreground">The last 5 messages from this user will be sent to WhatsApp.</span>}
                </span>
              </label>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    updateChat(confirm.chat.id, { blocked: true })
                    toast(`${confirm.chat.name} blocked`)
                    setConfirm(null)
                  }}
                >
                  Block
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "deleteMessages" && (
            /* WAWebDeleteMessagesPopup */
            (() => {
              const n = confirm.ids.length
              const allMine = messages.filter((x) => confirm.ids.includes(x.id)).every((x) => x.from === "me" && !x.revoked)
              const remove = (everyone: boolean) => {
                setMessages((ms) =>
                  everyone
                    ? ms.map((x) => (confirm.ids.includes(x.id) ? ({ id: x.id, kind: "text", from: x.from, time: x.time, text: "", revoked: true } as Message) : x))
                    : ms.filter((x) => !confirm.ids.includes(x.id))
                )
                setMsgSelect(null)
                setConfirm(null)
                toast(n === 1 ? "Message deleted" : `${n} messages deleted`)
              }
              return (
                <>
                  <DialogHeader className="items-center text-center">
                    <DialogTitle className="text-2xl font-normal">{n === 1 ? "Delete message?" : `Delete ${n} messages?`}</DialogTitle>
                  </DialogHeader>
                  {/* Stacked pill actions, as in the web client */}
                  <div className="flex flex-col gap-3">
                    {allMine && (
                      <Button variant="outline" className="h-11 w-full text-wa-negative-emphasized ring-border hover:bg-wa-negative-deemphasized" onClick={() => remove(true)}>
                        Delete for everyone
                      </Button>
                    )}
                    <Button variant="outline" className="h-11 w-full ring-border" onClick={() => remove(false)}>Delete for me</Button>
                    <DialogClose asChild><Button variant="borderless" className="h-11 w-full">Cancel</Button></DialogClose>
                  </div>
                </>
              )
            })()
          )}
          {confirm?.kind === "verified" && (
            /* WAWebCheckmarkInfoModal */
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2"><BadgeCheck className="size-5 text-primary" /> {active.name}</DialogTitle>
                <DialogDescription>WhatsApp&apos;s parent company Meta has verified this account based on their activity and information or documents they provide.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="ghost" onClick={() => toast("Learn more about verified accounts")}>Learn more about verified accounts</Button>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "psaBlock" && (
            /* WAWebPsaBlockContactPopup */
            <>
              <DialogHeader>
                <DialogTitle>Block {active.name}?</DialogTitle>
                <DialogDescription>WhatsApp won&apos;t be able to send you messages about new features or tips from this account.</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">You may still receive messages with important information about your account or WhatsApp services.</p>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button variant="destructive" onClick={() => { updateChat(active.id, { blocked: true }); setConfirm(null) }}>Block</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "resetLink" && (
            /* WAWebGroupLinkResetConfirmationModal */
            <>
              <DialogHeader>
                <DialogTitle>Reset link?</DialogTitle>
                <DialogDescription>People won&apos;t be able to use the current group link to join this group.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button variant="destructive" onClick={() => { toast("Group link reset"); setConfirm({ kind: "removeLinkMembers" }) }}>Reset link</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "removeLinkMembers" && (
            /* WAWebRemoveLinkJoinedMembersModal */
            <>
              <DialogHeader>
                <DialogTitle>Remove members</DialogTitle>
                <DialogDescription>These members joined using a group link.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col">
                {["Bruno Reis", "Júlia Prado"].map((n) => (
                  <label key={n} className="flex h-12 cursor-pointer items-center gap-3"><Checkbox defaultChecked />{n}</label>
                ))}
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Not now</Button></DialogClose>
                <Button variant="destructive" onClick={() => { toast("Members removed"); setConfirm(null) }}>Remove</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "capiAbout" && (
            /* WAWebCAPIGroupAboutModal */
            <>
              <DialogHeader>
                <DialogTitle>About your messages with this group</DialogTitle>
                <DialogDescription>
                  This group is managed by a business. The business may use another company to help manage messages in this group.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "webSearch" && (
            /* WAWebWebSearchPopup */
            <>
              <DialogHeader>
                <DialogTitle>Search web</DialogTitle>
                <DialogDescription>Would you like to search this on the web? This will upload the message to Google.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    if (!navigator.onLine) toast.error("Couldn't search the web. Check your computer's internet connection and try again.")
                    else window.open(`https://www.google.com/search?q=${encodeURIComponent(confirm.text)}`, "_blank", "noopener,noreferrer")
                    setConfirm(null)
                  }}
                >
                  Search web
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "eventLink" && (
            /* WAWebSharableEventLinkDialogs */
            <>
              <DialogHeader>
                <DialogTitle>{confirm.state === "loading" ? "Loading event…" : "Event not available"}</DialogTitle>
                <DialogDescription>
                  {confirm.state === "loading"
                    ? "Just a moment."
                    : confirm.state === "gone"
                      ? "This event may have been deleted or is no longer available."
                      : "Something went wrong. Please try again."}
                </DialogDescription>
              </DialogHeader>
              {confirm.state === "loading" ? (
                <div className="flex justify-center py-2"><Spinner size={28} /></div>
              ) : (
                <DialogFooter>
                  <DialogClose asChild><Button>OK</Button></DialogClose>
                </DialogFooter>
              )}
            </>
          )}
          {confirm?.kind === "smsInvite" && (
            /* WAWebOutContactSmsInviteConfirmModal */
            <>
              <DialogHeader>
                <DialogTitle>Send SMS invites?</DialogTitle>
                <DialogDescription>{confirm.count} contacts will get an SMS with a link to download WhatsApp. Carrier rates may apply.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button onClick={() => setConfirm({ kind: "inviteFailed", number: "" })}>Invite via SMS</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "multiVcardError" && (
            /* WAWebMessageMultiVcard */
            <>
              <DialogHeader>
                <DialogTitle>Contacts</DialogTitle>
                <DialogDescription>Couldn&apos;t load contact information. Please try again later.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "docIssue" && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {confirm.issue === "pdf"
                    ? /* WAWebPDFNErrorModals */ "Couldn't load this page"
                    : confirm.issue === "missing"
                    ? MISSING_MEDIA.document.title
                    : confirm.issue === "harmful"
                      ? "This file may be harmful"
                      : confirm.issue === "unsupported"
                        ? "Download unsupported file?"
                        : "Can't send changed file"}
                </DialogTitle>
                <DialogDescription>
                  {confirm.issue === "pdf"
                    ? "Try downloading the document to open it on your computer."
                    : confirm.issue === "missing"
                    ? /* WAWebMediaMissingModal */ MISSING_MEDIA.document.body
                    : confirm.issue === "harmful"
                      ? /* WAWebHarmfulFileWarningModal */ `${confirm.name} could harm your device. Only open files from people you trust.`
                      : confirm.issue === "unsupported"
                        ? /* WAWebMediaUnsupportedModal */ `${confirm.name} can't be opened on WhatsApp. You can download it and open it with another app.`
                        : /* WAWebMediaNotReadableModal */ "This document has changed since you tried to send it. Please try again."}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant={confirm.issue === "harmful" || confirm.issue === "unsupported" ? "outline" : "filled"}>{confirm.issue === "harmful" || confirm.issue === "unsupported" ? "Cancel" : "OK"}</Button></DialogClose>
                {confirm.issue === "harmful" && <Button variant="destructive" onClick={() => { toast(`Opening ${confirm.name}`); setConfirm(null) }}>Open file</Button>}
                {confirm.issue === "unsupported" && <Button onClick={() => { toast(`Downloading ${confirm.name}`); setConfirm(null) }}>Download</Button>}
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "historyBundle" && (
            /* WAWebMessageHistoryBundleMessage */
            <>
              <DialogHeader>
                <DialogTitle>Message history</DialogTitle>
                <DialogDescription>No message history to view</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "deleteChat" && (
            /* WAWebDeleteChatDialogV2 */
            <>
              <DialogHeader>
                <DialogTitle>{confirm.chat.group ? (confirm.chat.community ? "Exit group and community?" : `Exit ${confirm.chat.name}?`) : "Delete this chat?"}</DialogTitle>
                <DialogDescription>
                  {confirm.chat.group
                    ? confirm.chat.community
                      ? "By exiting this group you will also exit and lose access to the community."
                      : "Only group admins will be notified that you left the group."
                    : "Messages will only be removed from this device."}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    setChats((cs) => cs.filter((c) => c.id !== confirm.chat.id))
                    setPanel(null)
                    setActiveId("1")
                    setConfirm(null)
                  }}
                >
                  {confirm.chat.group ? "Exit" : "Delete chat"}
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "reportMessage" && (
            /* WAWebReportSpamPopup + WAWebReportPopupBase */
            <>
              <DialogHeader>
                <DialogTitle>{active.group ? "Report this group to WhatsApp?" : "Report this contact to WhatsApp?"}</DialogTitle>
                <DialogDescription>
                  {active.group
                    ? "This message will be forwarded to WhatsApp. No one in this group will be notified."
                    : "This message will be forwarded to WhatsApp. This contact won't be notified."}
                </DialogDescription>
              </DialogHeader>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox checked={reportToo} onCheckedChange={(v) => setReportToo(!!v)} />
                <span>
                  {active.group ? "Exit group and clear chat" : "Block contact"}
                  {reportToo && !active.group && (
                    <span className="block text-muted-foreground">This person won&apos;t be able to message or call you. You&apos;ll still see each other&apos;s messages in groups.</span>
                  )}
                </span>
              </label>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (reportToo && !active.group) updateChat(active.id, { blocked: true })
                    toast("Thank you for reporting", { description: "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone." })
                    setConfirm(null)
                  }}
                >
                  Report
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "unknownSafety" && (
            /* WAWebSafetyToolsModal */
            <>
              <DialogHeader>
                <DialogTitle>Staying safe in chats</DialogTitle>
                <DialogDescription>When receiving messages from an unknown sender, you can take any of these actions. They won&apos;t be notified if you do.</DialogDescription>
              </DialogHeader>
              <List>
                <ListItem>
                  <ListItemIcon><UserRound /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Profile name and photo</ListItemTitle>
                    <ListItemDescription>Names and photos set by the sender. WhatsApp doesn&apos;t verify this information.</ListItemDescription>
                  </ListItemContent>
                </ListItem>
                <ListItem>
                  <ListItemIcon><Globe /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>+55 11 90000-0000</ListItemTitle>
                    <ListItemDescription>Make sure that the country code of the number looks familiar.</ListItemDescription>
                  </ListItemContent>
                </ListItem>
              </List>
              <DialogFooter>
                <Button variant="destructive-tonal" onClick={() => setConfirm({ kind: "report", chat: active })}>Report contact</Button>
                <Button variant="destructive" onClick={() => setConfirm({ kind: "block", chat: active })}>Block</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "guide" && (
            /* WAWebGuidePopup: browser permission blocked */
            <>
              <DialogHeader>
                <DialogTitle>Allow camera and microphone</DialogTitle>
                <DialogDescription>
                  To make video calls, allow access to your camera and microphone in your browser&apos;s address bar. If you&apos;ve already updated your permission settings, reload WhatsApp Web for the change to take effect.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "sharePhone" && (
            /* WAWebSharePhoneNumberModal */
            <>
              <DialogHeader>
                <DialogTitle>{confirm.chat.id === "7" ? "Share phone number?" : "Phone number privacy"}</DialogTitle>
                <DialogDescription>
                  {confirm.chat.id === "7"
                    ? "Your phone number isn't shared in this chat. If you share it, this contact can see and save your number."
                    : "Your phone number is shared in this chat."}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">{confirm.chat.id === "7" ? "Cancel" : "OK"}</Button></DialogClose>
                {confirm.chat.id === "7" && (
                  <Button
                    onClick={() => {
                      toast("Phone number shared")
                      setConfirm(null)
                    }}
                  >
                    Share number
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "deleteContact" && (
            /* WAWebDeleteContactPopup */
            <>
              <DialogHeader>
                <DialogTitle>Delete contact?</DialogTitle>
                <DialogDescription>This contact will be deleted from WhatsApp and your phone.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel, keep contact</Button></DialogClose>
                <Button variant="destructive" onClick={() => { toast(`${confirm.chat.name} deleted`); setConfirm(null) }}>Delete contact</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "report" && (
            /* WAWebReportContactDialogV2 / WAWebReportGroupDialogV2 */
            <>
              <DialogHeader>
                <DialogTitle>{confirm.chat.group ? "Report this group to WhatsApp?" : `Report ${confirm.chat.name}?`}</DialogTitle>
                <DialogDescription>
                  {confirm.chat.group
                    ? "The last 5 messages in this group will be forwarded to WhatsApp. No one in this group will be notified."
                    : "The last 5 messages from this contact will be forwarded to WhatsApp. This contact will not be notified."}
                </DialogDescription>
              </DialogHeader>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox checked={reportToo} onCheckedChange={(v) => setReportToo(!!v)} />
                <span>
                  {confirm.chat.group ? "Exit group" : "Block contact"}
                  {reportToo && !confirm.chat.group && (
                    <span className="block text-muted-foreground">If you report and block, this person won&apos;t be able to message or call you.</span>
                  )}
                </span>
              </label>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (reportToo && !confirm.chat.group) updateChat(confirm.chat.id, { blocked: true })
                    toast("Thank you for reporting", { description: "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone." })
                    setConfirm(null)
                  }}
                >
                  {reportToo && !confirm.chat.group ? "Report and block" : "Report"}
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "adminReview" && (
            /* WAWebReportToAdminPopup */
            <>
              <DialogHeader>
                <DialogTitle>Send for admin review?</DialogTitle>
                <DialogDescription>This message will be sent to group admins for review. Other group members won&apos;t be notified.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    const id = toast.loading("Sending for admin review")
                    // Demo: reviews of polls fail.
                    const fail = confirm.message.kind === "poll"
                    setTimeout(() => (fail ? toast.error("Couldn't send for admin review", { id }) : toast.success("Sent for admin review", { id })), 900)
                    setConfirm(null)
                  }}
                >
                  Send
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "membersRemoved" && (
            /* WAWebMembersRemovedAlert */
            <>
              <DialogHeader>
                <DialogTitle>Members removed</DialogTitle>
                <DialogDescription>All members who joined using a group link were removed by an admin.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => { setConfirm(null); setPanel("permissions") }}>Manage link permissions</Button>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "safety" && (
            /* WAWebGroupSafetyToolsModal */
            <>
              <DialogHeader>
                <DialogTitle>Safety tools</DialogTitle>
                <DialogDescription>Here&apos;s what you can do to stay safe in group chats.</DialogDescription>
              </DialogHeader>
              <List>
                <ListItem>
                  <ListItemIcon><Flag /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Report messages in a group</ListItemTitle>
                    <ListItemDescription>Click on a message to report it. Nobody in the group will be notified.</ListItemDescription>
                  </ListItemContent>
                </ListItem>
                <ListItem>
                  <ListItemIcon><ThumbsDown /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Report group</ListItemTitle>
                    <ListItemDescription>Go to group chat info to report the group. Nobody in the group will know if you do.</ListItemDescription>
                  </ListItemContent>
                </ListItem>
                <ListItem>
                  <ListItemIcon><LogOut /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Exit group</ListItemTitle>
                    <ListItemDescription>Leave the group and stop receiving its messages.</ListItemDescription>
                  </ListItemContent>
                </ListItem>
              </List>
              <DialogFooter>
                <Button variant="outline" onClick={() => { setConfirm(null); setPanel("info") }}>Report group</Button>
                <DialogClose asChild><Button>Back to chat</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "suspended" && (
            /* WAWebSuspendedGroupModalV2 */
            <>
              <DialogHeader>
                <DialogTitle>This group is no longer available</DialogTitle>
                <DialogDescription>No messaging, adding members, downloading or forwarding media.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => toast("This group was suspended for violating WhatsApp's Terms of Service.")}>Why am I seeing this?</Button>
                <DialogClose asChild><Button>See group</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "saveFailed" && (
            /* WAWebFailedToSaveContactPopup */
            <>
              <DialogHeader>
                <DialogTitle>Couldn&apos;t save contact</DialogTitle>
                <DialogDescription>Couldn&apos;t save contact. Try again later.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "invite" && (
            /* WAWebOutContactInviteConfirmDialog */
            <>
              <DialogHeader>
                <DialogTitle>Invite to WhatsApp</DialogTitle>
                <DialogDescription>This contact isn&apos;t on WhatsApp. We&apos;ll send an invite for you.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                {/* The web client can't send SMS: the send fails (WAWebOutContactInviteFailureDialog). */}
                <Button onClick={() => setConfirm({ kind: "inviteFailed", number: confirm.number })}>Send invite</Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "inviteFailed" && (
            /* WAWebOutContactInviteFailureDialog */
            <>
              <DialogHeader>
                <DialogTitle>Invite not sent</DialogTitle>
                <DialogDescription>The invite couldn&apos;t be sent. Try inviting from WhatsApp on your phone, or copy the link below to send it a different way.</DialogDescription>
              </DialogHeader>
              <p className="text-sm">
                Copy invite link: <span className="text-wa-link">https://wa.me/invite</span>
              </p>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    navigator.clipboard?.writeText("https://wa.me/invite").then(
                      () => toast(COPY_LINK_TOAST.ok),
                      () => toast.error(COPY_LINK_TOAST.error)
                    )
                    setConfirm(null)
                  }}
                >
                  Copy link
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "clear" && (
            /* WAWebClearChatPopup */
            <>
              <DialogHeader>
                <DialogTitle>Clear this chat?</DialogTitle>
                <DialogDescription>This chat will be empty but will remain in your chat list.</DialogDescription>
              </DialogHeader>
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox checked={keepStarred} onCheckedChange={(v) => setKeepStarred(!!v)} />
                Keep starred messages
              </label>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (confirm.chat.id === active.id) setMessages([])
                    updateChat(confirm.chat.id, { preview: "" })
                    setConfirm(null)
                  }}
                >
                  Clear chat
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "exit" && (
            /* WAWebLeaveAndReportGroupModal */
            <>
              <DialogHeader>
                <DialogTitle>Exit group: “{confirm.chat.name}”?</DialogTitle>
                <DialogDescription>Only admins are notified when you leave a group.</DialogDescription>
              </DialogHeader>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox checked={reportToo} onCheckedChange={(v) => setReportToo(!!v)} />
                <span>
                  Report to WhatsApp
                  {reportToo && <span className="block text-muted-foreground">The last 5 messages in this chat will be sent to WhatsApp. No one in the group will know about this report.</span>}
                </span>
              </label>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button variant="destructive" onClick={() => setConfirm({ kind: "deleteGroup", chat: confirm.chat })}>
                  {reportToo ? "Report and exit" : "Exit and delete for me"}
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "deleteGroup" && (
            /* WAWebExitAndDeleteGroupDialogV2 */
            <>
              <DialogHeader>
                <DialogTitle>Delete “{confirm.chat.name}” group?</DialogTitle>
                <DialogDescription>Deleting this group will not delete any downloaded content from your device.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (confirm.chat.call) {
                      // Leaving fails while you are in the group's ongoing call.
                      toast.error("Couldn't leave group. Please try again.")
                      return setConfirm(null)
                    }
                    setChats((cs) => cs.filter((c) => c.id !== confirm.chat.id))
                    setConfirm(null)
                  }}
                >
                  Delete group for me
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "pinLimit" && (
            /* WAWebChatContextMenuItemPin */
            <>
              <DialogHeader>
                <DialogTitle>Pin chat</DialogTitle>
                <DialogDescription>Some of your pinned chats can&apos;t be seen on this device. To pin a different chat, unpin all chats first.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    setChats((cs) => cs.map((c) => ({ ...c, pinned: false })))
                    setConfirm(null)
                  }}
                >
                  Unpin all
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "lockArchived" && (
            /* WAWebChatLockArchivePopup */
            <>
              <DialogHeader>
                <DialogTitle>Lock chat</DialogTitle>
                <DialogDescription>This chat will be unarchived and moved to Locked chats.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    updateChat(confirm.chat.id, { archived: false, locked: true })
                    setConfirm(null)
                  }}
                >
                  Lock chat
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "markAll" && (
            /* WAWebMarkAllChatsAsReadChatlistHeaderDropdownItem */
            <>
              <DialogHeader>
                <DialogTitle>Mark all chats as read?</DialogTitle>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    setChats((cs) => cs.map((c) => ({ ...c, unread: undefined })))
                    setConfirm(null)
                  }}
                >
                  Mark all as read
                </Button>
              </DialogFooter>
            </>
          )}
          {confirm?.kind === "lockApp" && (
            /* WAWebScreenLockChatlistHeaderDropdownItem */
            <>
              <DialogHeader>
                <DialogTitle>Lock app?</DialogTitle>
                <DialogDescription>Some of your messages are still sending.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    setConfirm(null)
                    toast("App lock: WhatsApp locked")
                  }}
                >
                  Lock
                </Button>
              </DialogFooter>
            </>
          )}
          {(confirm?.kind === "clearSelected" || confirm?.kind === "deleteSelected") && (
            <>
              <DialogHeader>
                <DialogTitle>{confirm.kind === "clearSelected" ? "Clear selected chats" : "Delete selected chats"}?</DialogTitle>
                {confirm.kind === "clearSelected" && <DialogDescription>This chat will be empty but will remain in your chat list.</DialogDescription>}
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  variant="destructive"
                  onClick={() => {
                    const ids = selecting ?? []
                    if (confirm.kind === "clearSelected") setChats((cs) => cs.map((c) => (ids.includes(c.id) ? { ...c, preview: "" } : c)))
                    else setChats((cs) => cs.filter((c) => !ids.includes(c.id)))
                    setSelecting(null)
                    setConfirm(null)
                  }}
                >
                  {confirm.kind === "clearSelected" ? "Clear chat" : "Delete chat"}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* WAWebLabelEditInput: new / edit list */}
      <Dialog open={listEdit !== null} onOpenChange={(o) => !o && setListEdit(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{listEdit?.id ? "Edit list" : "Create new list"}</DialogTitle>
          </DialogHeader>
          <Input aria-label="List name" placeholder="List name" value={listEdit?.name ?? ""} onChange={(e) => setListEdit((l) => l && { ...l, name: e.target.value })} />
          {/* WAWebCreateOrEditListDrawer */}
          {(() => {
            const ids = listEdit?.id ? lists.find((l) => l.id === listEdit.id)?.chatIds ?? [] : listItems
            return (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">{ids.length ? `${ids.length} chats` : "Some chats are automatically added."}</span>
                {ids.map((id) => {
                  const c = chats.find((x) => x.id === id)
                  return c ? (
                    <div key={id} className="flex h-10 items-center gap-3 text-sm">
                      <span className="flex-1 truncate">{c.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          listEdit?.id
                            ? setLists((ls) => ls.map((l) => (l.id === listEdit.id ? { ...l, chatIds: l.chatIds.filter((x) => x !== id) } : l)))
                            : setListItems((xs) => xs.filter((x) => x !== id))
                        }
                      >
                        Remove from list
                      </Button>
                    </div>
                  ) : null
                })}
                <Button variant="borderless" className="self-start" onClick={() => setListPicker(true)}>
                  <Plus /> {ids.length ? "Edit people or groups" : "Add people or groups"}
                </Button>
              </div>
            )
          })()}
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!listEdit?.name.trim()}
              onClick={() => {
                const l = listEdit!
                if (l.id) setLists((ls) => ls.map((x) => (x.id === l.id ? { ...x, name: l.name.trim() } : x)))
                else setLists((ls) => [...ls, { id: `l${ls.length + 1}`, name: l.name.trim(), chatIds: listItems }])
                setListItems([])
                toast(l.id ? "List saved" : "List created")
                setListEdit(null)
              }}
            >
              {listEdit?.id ? "Save list" : "Create list"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={scheduling !== null} onOpenChange={(o) => !o && setScheduling(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Schedule message</DialogTitle>
          </DialogHeader>
          <Input aria-label="Message" placeholder="Type a message" value={scheduling ?? ""} onChange={(e) => setScheduling(e.target.value)} />
          <div className="flex gap-3">
            <DatePicker className="flex-1" value={scheduleDate} onValueChange={setScheduleDate} disablePast />
            <label className="flex w-28 flex-col gap-1">
              <span className="text-xs text-muted-foreground">Time</span>
              <input aria-label="Time" type="time" defaultValue="09:00" className="h-9 border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary" />
            </label>
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!scheduling?.trim() || !scheduleDate}
              onClick={() => {
                setScheduledCount((n) => n + 1)
                updateChat(active.id, { preview: "You scheduled a message", scheduled: true })
                setScheduling(null)
                toast("Scheduled", { action: { label: "Review scheduled messages", onClick: () => toast(`${scheduledCount + 1} scheduled messages`) } })
              }}
            >
              Schedule message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebScheduledMsgLimitDialog */}
      <Dialog open={scheduleLimit} onOpenChange={setScheduleLimit}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Schedule message</DialogTitle>
            <DialogDescription>You&apos;ve reached the maximum number of messages you can schedule.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => toast(`${scheduledCount} scheduled messages`)}>Review scheduled messages</Button>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebContactsModal / WAWebSelectModal (attach > Contact) */}
      <Dialog open={contactsOpen} onOpenChange={setContactsOpen}>
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0 sm:max-w-[420px]">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Send contacts</DialogTitle>
          </DialogHeader>
          <ContactPicker
            className="min-h-0 flex-1"
            groupByLetter={false}
            title="Contacts on WhatsApp"
            searchPlaceholder="Search contacts"
            confirmLabel="Send selected contacts"
            renderEmpty={() => <p className="p-8 text-center text-sm text-muted-foreground">No contacts found</p>}
            contacts={chats.filter((c) => !c.group).map((c) => ({
              id: c.id,
              name: c.name,
              subtitle: c.id === "7" ? "Inactive" : "Hey there! I am using Fastwa.",
              avatar: (
                <Avatar size="md">
                  <AvatarFallback color={getAvatarColor(c.name)}>{initials(c.name)}</AvatarFallback>
                </Avatar>
              ),
            }))}
            onConfirm={(ids) => {
              for (const id of ids) send({ kind: "contact", name: chats.find((c) => c.id === id)!.name })
              setContactsOpen(false)
            }}
          />
        </DialogContent>
      </Dialog>

      {/* WAWebMemberLabelCreateUpdateModal with its preview */}
      <Dialog open={tagDraft !== null} onOpenChange={(o) => !o && setTagDraft(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>{memberTag ? "Edit member tag" : "Add member tag"}</DialogTitle>
            <DialogDescription>Your member tag will appear under your name and is visible to everyone in the group.</DialogDescription>
          </DialogHeader>
          <div className="rounded-xl bg-wa-chat-wallpaper p-4">
            <div className="w-fit max-w-full rounded-lg rounded-tl-none bg-wa-bubble-incoming px-2.5 py-1.5 shadow-wa-bubble">
              <span className="block text-[13px] font-medium text-primary">
                Me <span className="text-muted-foreground">(You)</span>
              </span>
              <span className="block text-xs text-muted-foreground">{tagDraft?.trim() || "Member tag appears here"}</span>
              <span className="block text-sm">Hi, everyone!</span>
            </div>
          </div>
          <Input aria-label="Member tag" maxLength={30} value={tagDraft ?? ""} onChange={(e) => setTagDraft(e.target.value)} />
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button onClick={() => { setMemberTag(tagDraft?.trim() ?? ""); setTagDraft(null) }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New group: members, then WAWebNameGroupModal */}
      <Dialog open={newGroup?.step === "pick"} onOpenChange={(o) => !o && setNewGroup(null)}>
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0 sm:max-w-[420px]">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Add group members</DialogTitle>
          </DialogHeader>
          <ContactPicker
            className="min-h-0 flex-1"
            searchPlaceholder="Search name or number"
            contacts={chats.filter((c) => !c.group).map((c) => ({
              id: c.id,
              name: c.name,
              avatar: <Avatar size="md"><AvatarFallback color={getAvatarColor(c.name)}>{initials(c.name)}</AvatarFallback></Avatar>,
            }))}
            onConfirm={(ids) => setNewGroup({ step: "name", ids, name: "" })}
          />
        </DialogContent>
      </Dialog>
      <Dialog open={newGroup?.step === "name"} onOpenChange={(o) => !o && setNewGroup(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Name your group</DialogTitle>
            <DialogDescription>{newGroup?.ids.length === 1 ? "1 member" : `${newGroup ? newGroup.ids.length : 0} members`}</DialogDescription>
          </DialogHeader>
          <Input aria-label="Group name" placeholder="Group name (optional)" maxLength={100} value={newGroup?.name ?? ""} onChange={(e) => setNewGroup((g) => g && { ...g, name: e.target.value })} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewGroup((g) => g && { ...g, step: "pick" })}>Back</Button>
            <Button
              onClick={() => {
                if (!newGroup) return
                const id = `g${chats.length + 1}`
                const members = newGroup.ids.map((x) => chats.find((c) => c.id === x)?.name.split(" ")[0] ?? x)
                setChats((cs) => [{ id, name: newGroup.name.trim() || members.join(", "), group: true, time: now(), preview: "You created this group" }, ...cs])
                setActiveId(id)
                setNewGroup(null)
                setNewChat(false)
              }}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebGroupHistoryNewMemberAddDialog with WAWebGroupHistoryNewMemberToggleRow */}
      <Dialog open={historyAdd !== null} onOpenChange={(o) => !o && setHistoryAdd(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Send recent messages to new members?</DialogTitle>
            <DialogDescription>New members can see messages from before they joined. All available pinned messages will be included.</DialogDescription>
          </DialogHeader>
          <label className="flex cursor-pointer items-center justify-between gap-3 text-[15px]">
            <span>Message history: <span className="text-muted-foreground">100 recent messages</span></span>
            <Switch checked={historyAdd?.send ?? false} onCheckedChange={(v) => setHistoryAdd({ send: v })} />
          </label>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setHistoryAdd(null); toast("Members added") }}>Not now</Button>
            <Button onClick={() => { toast(historyAdd?.send ? "Members added with 100 recent messages" : "Members added"); setHistoryAdd(null) }}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebEphemeralSettings: timer picker */}
      <Dialog open={ephemeralPick !== null} onOpenChange={(o) => !o && setEphemeralPick(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Disappearing messages</DialogTitle>
            <DialogDescription>For more privacy and storage, all new messages will disappear for everyone in this chat after the selected duration.</DialogDescription>
          </DialogHeader>
          <RadioGroup value={ephemeralPick ?? "Off"} onValueChange={setEphemeralPick} className="gap-0">
            {["24 hours", "7 days", "90 days", "After reading", "Off"].map((d) => (
              <label key={d} className="flex h-12 cursor-pointer items-center gap-4 px-1 text-base">
                <RadioGroupItem value={d} /> {d}
              </label>
            ))}
          </RadioGroup>
          {ephemeralPick === "After reading" && (
            /* WAWebAfterReadNux */
            <p className="text-sm text-muted-foreground">
              {/* WAWebAfterReadDurationPopup */}
              <span className="font-medium text-foreground">After reading timer</span>: New messages will disappear for each member of the chat after they&apos;ve read them. Unread messages will disappear in 24 hours.
            </p>
          )}
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                const v = ephemeralPick ?? "Off"
                setEphemeral((e) => ({ ...e, [active.id]: v }))
                setEphemeralPick(null)
                if (v !== "Off") setEphemeralNux(v)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebEphemeralKicNux */}
      <Dialog open={ephemeralNux !== null} onOpenChange={(o) => !o && setEphemeralNux(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <div className="mx-auto mt-2 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized"><Timer className="size-8" /></div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>Disappearing messages are on in this chat</DialogTitle>
            <DialogDescription>This increases your privacy and can improve storage on your device.</DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex gap-3"><Timer className="size-5 shrink-0 text-muted-foreground" />
              {ephemeralNux === "After reading"
                ? "With the after reading timer, messages disappear after they're read. Unread messages will disappear after 24 hours."
                : "New messages disappear after the selected duration, except when kept."}
            </li>
            <li className="flex gap-3"><Bookmark className="size-5 shrink-0 text-muted-foreground" />Anyone can keep or unkeep messages in the chat. Group admins can limit this.</li>
            <li className="flex gap-3"><ShieldAlert className="size-5 shrink-0 text-muted-foreground" />People may find other ways to save messages.</li>
          </ul>
          <DialogFooter>
            <DialogClose asChild><Button className="w-full">OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebKicNux */}
      <Dialog open={kicNux === "open"} onOpenChange={(o) => !o && setKicNux("seen")}>
        <DialogContent className="sm:max-w-[420px]">
          <div className="mx-auto mt-2 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized"><Bookmark className="size-8" /></div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>You can now keep messages in the chat from disappearing</DialogTitle>
          </DialogHeader>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex gap-3"><Bookmark className="size-5 shrink-0 text-muted-foreground" />Keep messages you want to refer back to by selecting the bookmark icon.</li>
            <li className="flex gap-3"><Users className="size-5 shrink-0 text-muted-foreground" />Kept messages will not disappear from the chat, and everyone can see them.</li>
            <li className="flex gap-3"><ShieldCheck className="size-5 shrink-0 text-muted-foreground" />Anyone can keep messages in the chat, but you have the final say if your messages are kept or not. If you unkeep your message, no one can keep it again.</li>
          </ul>
          <DialogFooter>
            <DialogClose asChild><Button className="w-full">OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebChatLockSetupCodeModal */}
      <Dialog open={codeSetup} onOpenChange={setCodeSetup}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Set up your secret code</DialogTitle>
            <DialogDescription>Use a secret code to hide and open your locked chats. You can change it later in Settings &gt; Secret code.</DialogDescription>
          </DialogHeader>
          <Input type="password" aria-label="New secret code" placeholder="Secret code" />
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                setCodeSetup(false)
                toast("Secret code updated")
              }}
            >
              Next
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebVcardModalDetails / WAWebVcardWidChoiceModal */}
      <Dialog open={vcard !== null} onOpenChange={(o) => !o && setVcard(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{vcard?.choose ? "Choose a phone number" : vcard?.name}</DialogTitle>
          </DialogHeader>
          {vcard?.choose ? (
            <List>
              {["+55 11 98123-4567", "+55 21 99876-5432"].map((n, i) => (
                <ListItem
                  key={n}
                  onClick={() => {
                    toast(`Starting chat with ${n}`)
                    setVcard(null)
                  }}
                >
                  <ListItemIcon><Phone /></ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>{n}</ListItemTitle>
                    <ListItemDescription>{i ? "Work" : "Mobile"}</ListItemDescription>
                  </ListItemContent>
                </ListItem>
              ))}
            </List>
          ) : (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Mobile</dt>
              <dd>+55 11 98123-4567</dd>
              <dt className="text-muted-foreground">Work</dt>
              <dd>+55 21 99876-5432</dd>
              <dt className="text-muted-foreground">Nickname</dt>
              <dd>Ju</dd>
              <dt className="text-muted-foreground">Birthday</dt>
              <dd>14/08</dd>
            </dl>
          )}
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebViewRepliesThreadsModal */}
      <Dialog open={replies !== null} onOpenChange={(o) => !o && setReplies(null)}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle>Replies</DialogTitle>
            <DialogDescription>{replies ? previewOf(replies) : ""}</DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-2 text-sm">
            {replies &&
              messages
                .filter((x) => x.quote?.text === previewOf(replies))
                .map((x) => (
                  <li key={x.id} className="rounded-lg bg-wa-wash px-3 py-2">
                    <span className="block text-xs font-medium text-primary">{x.from === "me" ? "You" : x.from}</span>
                    {previewOf(x)}
                  </li>
                ))}
          </ul>
        </DialogContent>
      </Dialog>

      {/* WAWebAddToListModal */}
      <Dialog open={listPicker} onOpenChange={setListPicker}>
        <DialogContent className="flex h-[520px] flex-col gap-0 p-0 sm:max-w-[420px]">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Edit list items</DialogTitle>
          </DialogHeader>
          <ContactPicker
            className="min-h-0 flex-1"
            groupByLetter={false}
            confirmLabel="Done"
            defaultSelected={listEdit?.id ? lists.find((l) => l.id === listEdit.id)?.chatIds ?? [] : listItems}
            contacts={chats.map((c) => ({
              id: c.id,
              name: c.name,
              avatar: (
                <Avatar size="md">
                  <AvatarFallback color={getAvatarColor(c.name)}>{c.group ? <AvatarGroupIcon /> : initials(c.name)}</AvatarFallback>
                </Avatar>
              ),
            }))}
            onConfirm={(ids) => {
              if (listEdit?.id) setLists((ls) => ls.map((l) => (l.id === listEdit.id ? { ...l, chatIds: ids } : l)))
              else setListItems(ids)
              setListPicker(false)
            }}
          />
        </DialogContent>
      </Dialog>

      {/* "React" menu item: full reaction picker */}
      <Dialog open={reactFor !== null} onOpenChange={(o) => !o && setReactFor(null)}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-[360px]" aria-describedby={undefined}>
          <DialogTitle className="sr-only">React</DialogTitle>
          <EmojiPicker
            variant="reaction"
            className="h-[360px]"
            onSelect={(e) => {
              if (reactFor) react(reactFor, e)
              setReactFor(null)
            }}
          />
        </DialogContent>
      </Dialog>

      {/* WAWebExternalLinkPopup / WAWebSuspiciousLinkPopup */}
      <Dialog open={openLink !== null} onOpenChange={(o) => !o && setOpenLink(null)}>
        <DialogContent className="sm:max-w-[420px]" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Open this link?</DialogTitle>
          {openLink && (
            <LinkSafetyContent
              href={openLink}
              onCancel={() => setOpenLink(null)}
              onOpen={() => {
                window.open(openLink, "_blank", "noopener,noreferrer")
                setOpenLink(null)
              }}
            />
          )}
        </DialogContent>
      </Dialog>
      {pip && <PipPlayer title={pip.title} href={pip.url} onClose={() => setPip(null)} />}

      {/* WAWebCartDrawer */}
      <Dialog open={cartOpen} onOpenChange={setCartOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Your cart</DialogTitle>
            <DialogDescription>{active.name} · {cart.reduce((n, i) => n + i.qty, 0)} items</DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col divide-y">
            {cart.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3">
                <span className="flex size-12 items-center justify-center rounded-lg bg-wa-wash"><ShoppingCart className="size-5 text-muted-foreground" /></span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate">{i.name}</span>
                  <span className="text-sm text-muted-foreground">R$ {(i.price * i.qty).toFixed(2).replace(".", ",")}</span>
                </span>
                <span className="flex items-center rounded-full border">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setCart((c) => c.map((x) => (x.id === i.id ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0))} className="size-8 cursor-pointer">−</button>
                  <span className="w-6 text-center text-sm">{i.qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setCart((c) => c.map((x) => (x.id === i.id ? { ...x, qty: x.qty + 1 } : x)))} className="size-8 cursor-pointer">+</button>
                </span>
              </li>
            ))}
            {cart.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">Your cart is empty</li>}
          </ul>
          <p className="flex justify-between text-base font-medium">
            <span>Estimated total</span>
            <span>R$ {cart.reduce((n, i) => n + i.price * i.qty, 0).toFixed(2).replace(".", ",")}</span>
          </p>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Continue shopping</Button></DialogClose>
            <Button
              disabled={cart.length === 0}
              onClick={() => {
                send({ kind: "text", text: `🛒 ${cart.map((i) => `${i.qty}× ${i.name}`).join(", ")}` })
                setCartOpen(false)
              }}
            >
              Send to business
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Forward: WAWebMultiSelectChatList */}
      <Dialog open={forwarding !== null} onOpenChange={(o) => !o && setForwarding(null)}>
        <DialogContent className="flex max-h-[600px] flex-col sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Forward message to</DialogTitle>
            {forwarding && forwarding.message.kind === "image" && (
              <DialogDescription>Can&apos;t send messages that have been forwarded many times</DialogDescription>
            )}
          </DialogHeader>
          <div className="-mx-2 min-h-0 flex-1 overflow-y-auto">
            {(
              [
                ["Recent chats", chats.slice(0, 4)],
                ["Other chats", chats.slice(4).filter((c) => c.group)],
                ["Other contacts", chats.slice(4).filter((c) => !c.group)],
              ] as const
            ).map(([title, list]) =>
              list.length ? (
                <section key={title}>
                  <h3 className="px-4 pt-3 pb-1 text-sm text-wa-action-emphasized">{title}</h3>
                  {title === "Recent chats" && (
                    <button type="button" onClick={() => { toast("Forwarded to yourself"); setForwarding(null) }} className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-left hover:bg-wa-highlight">
                      <Avatar size="md"><AvatarFallback color="green">ME</AvatarFallback></Avatar>
                      <span className="flex flex-col"><span>Me</span><span className="text-xs text-muted-foreground">Message yourself</span></span>
                    </button>
                  )}
                  {list.map((c) => {
                    const on = forwarding?.ids.includes(c.id) ?? false
                    return (
                      <label key={c.id} className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-4 hover:bg-wa-highlight">
                        <Checkbox
                          checked={on}
                          onCheckedChange={(v) =>
                            setForwarding((f) => {
                              if (!f) return f
                              const next = v ? [...f.ids, c.id] : f.ids.filter((x) => x !== c.id)
                              if (v && c.group && f.ids.some((x) => chats.find((y) => y.id === x)?.group)) {
                                toast.error("Forwarded messages can only be sent to one group chat at a time.")
                                return f
                              }
                              return { ...f, ids: next }
                            })
                          }
                        />
                        <Avatar size="md"><AvatarFallback color={getAvatarColor(c.name)}>{c.group ? <AvatarGroupIcon /> : initials(c.name)}</AvatarFallback></Avatar>
                        <span className="truncate">{c.name}</span>
                      </label>
                    )
                  })}
                </section>
              ) : null
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!forwarding?.ids.length}
              onClick={() => {
                const n = forwarding ? forwarding.ids.length : 0
                toast(`Forwarded to ${n} chat${n === 1 ? "" : "s"}`)
                setForwarding(null)
              }}
            >
              Forward
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebMessageEditModal */}
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle>Edit message</DialogTitle>
          </DialogHeader>
          <Input aria-label="Edit message" value={editing?.text ?? ""} onChange={(e) => setEditing((x) => x && { ...x, text: e.target.value })} />
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              aria-label="Send edited message"
              disabled={!editing?.text.trim()}
              onClick={() => {
                const ed = editing!
                setMessages((ms) => ms.map((x) => (x.id === ed.id && x.kind === "text" ? { ...x, text: ed.text.trim(), edited: true } : x)))
                setEditing(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={editLimit} onOpenChange={setEditLimit}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Time limit has passed</DialogTitle>
            <DialogDescription>You have 15 minutes to start and then finish editing a message.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebPinMessageModal: 3 pins per chat; the 4th replaces the oldest */}
      <Dialog open={pinning !== null} onOpenChange={(o) => !o && setPinning(null)}>
        <DialogContent className="sm:max-w-[400px]">
          {pinning && pinned.length >= 3 && !pinned.includes(pinning.id) ? (
            <>
              <DialogHeader>
                <DialogTitle>Replace oldest pin?</DialogTitle>
                <DialogDescription>Your new pin will replace the oldest one.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button onClick={() => setPinned((p) => p.slice(1))}>Continue</Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>{pinned.length ? "Choose how long your new pin lasts" : "Choose how long your pin lasts"}</DialogTitle>
                <DialogDescription>You can unpin at any time.{pinning?.disappearing ? " Message may disappear before the pin." : ""}</DialogDescription>
              </DialogHeader>
              <RadioGroup value={pinFor} onValueChange={setPinFor} className="gap-0">
                {["24 hours", "7 days", "30 days"].map((d) => (
                  <label key={d} className="flex h-12 cursor-pointer items-center gap-4 px-1 text-base">
                    <RadioGroupItem value={d} /> {d}
                  </label>
                ))}
              </RadioGroup>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  onClick={() => {
                    setPinned((p) => [...p.filter((x) => x !== pinning!.id), pinning!.id])
                    toast(`Message pinned for ${pinFor}`)
                    setPinning(null)
                  }}
                >
                  Pin
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* WAWebQuarantinedAttachmentInterstitial */}
      <Dialog open={quarantine} onOpenChange={setQuarantine}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Attachment blocked by strict account settings</DialogTitle>
            <DialogDescription>
              Files from unknown senders may put your personal info or device security at risk. Only unblock this attachment if you trust this sender.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={unmuteAsk} onOpenChange={setUnmuteAsk}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{active.group ? "Unmute this group?" : "Unmute this chat?"}</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                updateChat(active.id, { muted: false })
                setUnmuteAsk(false)
              }}
            >
              Unmute
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Toaster />
      </div>
    </TooltipProvider>
    </EmojiSpriteProvider>
  )
}

function MessageBody({
  message: m,
  onVote,
  onQuarantined,
  rsvp = {},
  onRsvp,
  onVcard,
  onDocIssue,
  onLink,
  onVideo,
  onEventLink,
}: {
  message: Message
  onVote: (id: string) => void
  onQuarantined?: () => void
  rsvp?: Record<string, "going" | "maybe" | "not-going">
  onRsvp?: (id: string, r: "going" | "maybe" | "not-going") => void
  onVcard?: (name: string, choose: boolean) => void
  onDocIssue?: (issue: "missing" | "harmful" | "unsupported" | "changed" | "pdf", name: string) => void
  onLink?: (href: string) => void
  onEventLink?: () => void
  onVideo?: (m: { title: string; url: string }) => void
}) {
  switch (m.kind) {
    case "text":
      if (m.revoked)
        return (
          <MessageContent time={m.time}>
            <DeletedMessage mine={m.from === "me"} />
          </MessageContent>
        )
      return (
        <MessageContent time={m.time} status={m.status} failReason={m.failReason} edited={m.edited} kept={m.kept} disappearing={m.disappearing}>
          <ReadMore lines={6}>
          {m.text.split(/\|\|(.+?)\|\|/).map((part, i) =>
            i % 2 ? <Spoiler key={i}><EmojiText>{part}</EmojiText></Spoiler> : <EmojiText key={i}>{part}</EmojiText>
          )}
          </ReadMore>
        </MessageContent>
      )
    case "link":
      return (
        <>
          <LinkPreview url={m.url} title={m.title} description={m.description} />
          {m.event && (
            /* WAWebMessageText event link */
            <div className="px-[7px] pt-1">
              <Button variant="tonal" size="sm" onClick={onEventLink}><CalendarDays /> View event</Button>
            </div>
          )}
          {m.video && (
            /* WAWebMediaVideoLinkPreview */
            <div className="flex gap-2 px-[7px] pt-1">
              <Button variant="tonal" size="sm" onClick={() => onVideo?.(m)}><Play /> Open video player</Button>
              <Button variant="ghost" size="sm" onClick={() => onLink?.(m.url)}>Open link</Button>
            </div>
          )}
          <MessageContent time={m.time} status={m.status}>
            <MessageLink href={m.url} onOpenRequest={onLink}>{m.text}</MessageLink>
          </MessageContent>
        </>
      )
    case "voice":
      return (
        <VoiceMessage
          duration={m.duration}
          variant={m.audio ? "audio" : "voice"}
          mediaState={m.mediaState}
          onMediaAction={() => toast("Downloading voice message")}
          avatar={
            <Avatar size="md">
              <AvatarFallback color={getAvatarColor(m.from)}>{initials(m.from === "me" ? "Me" : m.from)}</AvatarFallback>
            </Avatar>
          }
          time={m.time}
          meta={m.status && <MessageStatus status={m.status} />}
        />
      )
    case "document":
      return (
        <>
          {m.quarantined ? (
            /* WAWebMessageQuarantined: opens WAWebQuarantinedAttachmentInterstitial */
            <button
              type="button"
              onClick={() => onQuarantined?.()}
              className="m-[3px] flex w-[280px] cursor-pointer items-center gap-3 rounded-md bg-wa-bubble-overlay p-3 text-left"
            >
              <ShieldAlert className="size-8 shrink-0 text-wa-negative-emphasized" />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm">{m.name}</span>
                <span className="text-xs text-muted-foreground">Attachment blocked</span>
              </span>
            </button>
          ) : (
            <DocumentMessage name={m.name} size={m.size} pages={m.pages} onDownload={() => (m.issue ? onDocIssue?.(m.issue, m.name) : toast(`Downloading ${m.name}`))} />
          )}
          <MessageMeta className="justify-end px-[7px] pb-[3px]" time={m.time} status={m.status} failReason={m.failReason} />
        </>
      )
    case "poll":
      return (
        <>
          <PollMessage question={m.question} options={m.options} selected={m.selected} onVote={onVote} />
          <MessageMeta className="justify-end px-[7px] pb-[3px]" time={m.time} status={m.status} />
        </>
      )
    case "call":
      return m.joined != null ? (
        /* WAWebCallLogIcceBubble: group call summary */
        <CallMessage direction={m.direction} type={m.video ? "video" : "voice"} title={m.video ? "Video call" : "Voice call"} time={m.time} joined={m.joined} />
      ) : (
        /* WAWebOneOnOneIcceCallBubble: Call {name} for answered calls, Call back when missed */
        <CallMessage
          direction={m.direction}
          type={m.video ? "video" : "voice"}
          time={m.time}
          group={m.group}
          unanswered={m.unanswered}
          onCallBack={() => toast("Calling…")}
          actionLabel={m.direction === "missed" || m.from === "me" ? "Call back" : `Call ${m.from}`}
        />
      )
    case "album":
      return (
        <AlbumMessage
          images={m.images}
          onOpen={(i) => toast(`Open photo ${i + 1}`)}
          footer={<MessageMeta className="justify-end px-1 pt-1" time={m.time} status={m.status} />}
        />
      )
    case "event":
      return (
        <>
          <EventMessage
            title={m.title}
            date={m.date}
            location={m.location}
            call={m.call}
            canceled={m.canceled}
            going={3}
            response={rsvp[m.id]}
            onResponse={m.from === "me" ? undefined : (r) => onRsvp?.(m.id, r)}
            onEdit={m.from === "me" ? () => toast("Edit event") : undefined}
          />
          <MessageMeta className="justify-end px-[7px] pb-[3px]" time={m.time} />
        </>
      )
    case "invite":
      return (
        <>
          <GroupInviteMessage name={m.group} expired={m.expired} onView={() => toast(`Opening invite to ${m.group}`)} />
          <MessageMeta className="justify-end px-[7px] pb-[3px]" time={m.time} />
        </>
      )
    case "contact":
      /* WAWebMessageVcard */
      return (
        <>
          <ContactMessage
            name={m.name}
            actions={
              <>
                <ContactMessageAction onClick={() => onVcard?.(m.name, false)}>View</ContactMessageAction>
                <ContactMessageAction onClick={() => onVcard?.(m.name, true)}>Message</ContactMessageAction>
                <ContactMessageAction onClick={() => toast("Download contact?")}>Save contact</ContactMessageAction>
                <ContactMessageAction onClick={() => toast("You're no longer a group admin. Only group admins can add members to the group.")}>Add to group</ContactMessageAction>
              </>
            }
          />
          <MessageMeta className="justify-end px-[7px] pb-[3px]" time={m.time} />
        </>
      )
    case "viewOnce":
      return <ViewOnceMessage kind={m.media} expired={m.expired} time={m.time} />
    case "liveLocation":
      /* WAWebMessageLiveLocation */
      return (
        <MessageContent time={m.time}>
          <span className="block font-medium">Live location not available</span>
          <span className="text-sm text-wa-bubble-meta">Live location is not available on this device. View location on your phone.</span>
        </MessageContent>
      )
    case "unsupported":
      /* WAWebMessageComponent: unknown message type */
      return (
        <MessageContent time={m.time}>
          <span className="text-sm text-wa-bubble-meta italic">This message type isn&apos;t supported. To see it, get the latest version of WhatsApp.</span>
        </MessageContent>
      )
    case "image":
      return (
        <MessageMedia time={m.time} status={m.status} caption={m.caption} hd={m.hd} aria-label="Open picture">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt="" />
          {m.gif && <GifPlayOverlay />}
        </MessageMedia>
      )
    default:
      return null
  }
}

/** WAWebMessageGif: GIF badge + play affordance over the first frame. */
function GifPlayOverlay() {
  const [playing, setPlaying] = React.useState(false)
  return playing ? null : (
    <button
      type="button"
      aria-label="Play GIF"
      onClick={() => setPlaying(true)}
      className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/10"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-black/50 text-xs font-bold text-white">GIF</span>
    </button>
  )
}

type ButterKind =
  | "offline"
  | "phone"
  | "resume"
  | "loading"
  | "syncing"
  | "update"
  | "locale"
  | "brigading"
  | "backgroundSync"
  | "logout"
  | "managed"
  | "takeover"
  | "restricted"
  | "contactsNux"

/** WAWebChatlistPanelFunctionalLegacy: directory lookup row while searching. */
const ORG_DIRECTORY = ["Helena Duarte", "Igor Matos", "Marcos Vieira", "Paula Rocha"]

function OrgSearching({ query, onOpen }: { query: string; onOpen: (name: string) => void }) {
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    const t = setTimeout(() => setDone(true), 800)
    return () => clearTimeout(t)
  }, [])
  if (!done)
    return (
      <p role="status" className="flex items-center gap-3 px-6 py-2 text-sm text-muted-foreground">
        <Spinner size={16} /> Searching for organization members
      </p>
    )
  const hits = ORG_DIRECTORY.filter((n) => n.toLowerCase().includes(query.toLowerCase()))
  if (!hits.length) return null
  return (
    <section aria-label="Organization members">
      <h3 className="px-6 pt-2 pb-1 text-sm text-wa-action-emphasized">Organization members</h3>
      {hits.map((n) => (
        <button key={n} type="button" onClick={() => onOpen(n)} className="mx-3 flex h-14 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left hover:bg-wa-highlight">
          <Avatar size="md"><AvatarFallback color={getAvatarColor(n)}>{initials(n)}</AvatarFallback></Avatar>
          <span className="flex flex-col"><span>{n}</span><span className="text-xs text-muted-foreground">Fastwa · Directory</span></span>
        </button>
      ))}
    </section>
  )
}

/** WAWebChatstateInfo: presence is fetched after the chat opens. */
function Presence() {
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), 600)
    return () => clearTimeout(t)
  }, [])
  return <>{ready ? "online" : "Loading…"}</>
}

/** WAWebChatListSearch placeholders per filter. */
const SEARCH_PLACEHOLDER: Record<string, string> = {
  all: "Search or start a new chat",
  unread: "Search unread chats",
  favorites: "Search favorite chats",
  groups: "Search group chats",
  contacts: "Search chats with contacts",
  nonContacts: "Search chats with people who aren't in your contacts",
  mentions: "Search mentions and replies",
  community: "Search community chats",
}

const BUTTER_DEMOS: [ButterKind, string][] = [
  ["offline", "Computer not connected"],
  ["phone", "Phone not connected"],
  ["resume", "Connecting to WhatsApp"],
  ["loading", "Messages are loading"],
  ["syncing", "Syncing chats"],
  ["update", "New version available"],
  ["locale", "Language out of sync"],
  ["brigading", "High volume of messages"],
  ["backgroundSync", "Background sync"],
  ["logout", "Logged out"],
  ["managed", "Managed account"],
  ["takeover", "Contacts being restored"],
  ["restricted", "Account restricted"],
  ["contactsNux", "Manage contacts"],
]

/** WAWeb*Butterbar: one-line status banners at the top of the chat list. */
function Butterbar({ kind, onDismiss, onChange }: { kind: ButterKind; onDismiss: () => void; onChange: (k: ButterKind | null) => void }) {
  const [retrying, setRetrying] = React.useState(false)
  const [blocking, setBlocking] = React.useState(true)
  const link = (label: string, onClick: () => void) => (
    <button type="button" onClick={onClick} className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">{label}</button>
  )
  const body: Record<ButterKind, { icon: React.ReactNode; variant: "info" | "warning" | "negative" | "accent"; title: string; text?: React.ReactNode; action?: React.ReactNode }> = {
    /* WAWebOfflineButterbar */
    offline: { icon: <WifiOff />, variant: "warning", title: "Computer not connected", text: "Make sure your computer has an active internet connection." },
    /* WAWebPrimaryButterbar */
    phone: { icon: <Smartphone />, variant: "warning", title: "Phone not connected", text: "Make sure your phone has an active internet connection." },
    /* WAWebResumeButterbar */
    resume: {
      icon: <RefreshCw className={retrying ? "animate-spin" : undefined} />,
      variant: "warning",
      title: "Connecting to WhatsApp",
      text: retrying ? "Retrying…" : "Retrying in 5s…",
      action: !retrying && link("Retry now", () => { setRetrying(true); setTimeout(() => onChange(null), 1500) }),
    },
    /* WAWebOfflineProgressButterbar */
    loading: {
      icon: <Spinner size={22} />,
      variant: "info",
      title: "Messages are loading.",
      text: "Messages are still loading. You can continue to wait, or log out and relink with your phone.",
    },
    /* WAWebOfflineResumeProgressToastbar */
    syncing: { icon: <RefreshCw className="animate-spin" />, variant: "info", title: "Syncing chats..." },
    /* WAWebPrimaryButterbar (update) */
    update: { icon: <Download />, variant: "accent", title: "A new version of WhatsApp is available.", action: link("Refresh to update", () => location.reload()) },
    /* WAWebLocaleManualUpdateButterbar */
    locale: {
      icon: <Languages />,
      variant: "info",
      title: "Language out of sync",
      text: "The language on this device doesn't match the language on your phone",
      action: link("Update now", onDismiss),
    },
    /* WAWebBrigadingButterBar */
    brigading: {
      icon: <ShieldAlert />,
      variant: blocking ? "info" : "warning",
      title: blocking ? "Your device is receiving a high volume of messages" : "Message blocking turned off",
      text: blocking ? "Messages from unknown accounts are being blocked." : "Messages from unknown accounts aren't being blocked anymore.",
      action: link(blocking ? "Turn off in settings" : "Turn on in settings", () => setBlocking((b) => !b)),
    },
    /* WAWebChatButterbar */
    backgroundSync: { icon: <RefreshCw />, variant: "info", title: "Background sync on", action: link("Turn off", onDismiss) },
    /* WAWebLogoutReasonBanner */
    logout: { icon: <LogOut />, variant: "negative", title: "You have been logged out. To log back in, you will need to verify your phone number." },
    /* WAWebManagedAccountBanner */
    managed: { icon: <Building2 />, variant: "info", title: "This is a managed account." },
    /* WAWebChatContact (restricted account) */
    restricted: { icon: <Ban />, variant: "negative", title: "Your account is restricted", text: "You can't message people you don't have a chat with for now.", action: link("Learn more", onDismiss) },
    /* WAWebNativeContactsNuxPopup */
    contactsNux: { icon: <UserPlus />, variant: "accent", title: "Manage contacts from web", text: "Add, edit and delete contacts without picking up your phone.", action: link("Got it", onDismiss) },
    /* WAWebAccountTakeOverBanner */
    takeover: {
      icon: <ShieldCheck />,
      variant: "info",
      title: "Some contacts that are used for your privacy settings aren't fully restored.",
      text: "For additional security, your contacts will be fully restored later.",
    },
  }
  const b = body[kind]
  return (
    <Alert role="status" variant={b.variant} className="mx-3 my-2 w-auto" onDismiss={onDismiss}>
      {b.icon}
      <AlertContent>
        <AlertTitle className="text-sm">{b.title}</AlertTitle>
        {b.text && <AlertDescription className="text-xs">{b.text}</AlertDescription>}
        {b.action}
      </AlertContent>
    </Alert>
  )
}

function MessageMenu({
  message,
  onReply,
  onDelete,
  onInfo,
  onEdit,
  onPin,
  onAdminReview,
  onKeep,
  onReport,
  onViewReplies,
  onForward,
  onSearchWeb,
  onReact,
  onQuickReact,
  onMessageAuthor,
  onAskAI,
  group = false,
  kind,
}: {
  message: Message
  onReact?: () => void
  /** Quick reaction pill shown above the context menu. */
  onQuickReact?: (emoji: string) => void
  /** Groups: "Message <author>" (WAWebMessageAuthorDropdownItem). */
  onMessageAuthor?: () => void
  /** Own text messages: "Ask Meta AI" (wire it to your assistant). */
  onAskAI?: () => void
  group?: boolean
  onInfo: () => void
  onReply: () => void
  onDelete: () => void
  onEdit?: () => void
  onPin?: () => void
  /** Group chats: WAWebReportToAdminPopup. */
  onAdminReview?: () => void
  /** Disappearing messages: keep in chat (WAWebKicNux on first use). */
  onKeep?: () => void
  onReport?: () => void
  onForward?: () => void
  onSearchWeb?: () => void
  /** Shown when other messages quote this one. */
  onViewReplies?: () => void
  kind: "context" | "dropdown"
}) {
  const Content = kind === "context" ? ContextMenuContent : DropdownMenuContent
  const Item = kind === "context" ? ContextMenuItem : DropdownMenuItem
  const Sep = kind === "context" ? ContextMenuSeparator : DropdownMenuSeparator
  const text = message.kind === "text" || message.kind === "link" ? message.text : null
  const mine = message.from === "me"
  if (message.revoked)
    /* WAWebMessageRevoked: only Delete (for me) is left */
    return (
      <Content {...(kind === "dropdown" ? { align: "end" as const } : {})}>
        <Item variant="destructive" onSelect={onDelete}><Trash2 /> Delete</Item>
      </Content>
    )
  return (
    <Content
      {...(kind === "dropdown" ? { align: "end" as const } : {})}
      className={onQuickReact ? "overflow-visible" : undefined}
    >
      {onQuickReact && (
        /* WAWebMessageContextMenu reaction tray, floating above the menu */
        <div className="absolute right-0 bottom-full mb-2">
          <ReactionPicker
            onSelect={(e) => {
              onQuickReact(e)
              document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
            }}
            onMore={() => {
              document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
              onReact?.()
            }}
          />
        </div>
      )}
      {mine && <Item onSelect={onInfo}><Info /> Message info</Item>}
      <Item onSelect={onReply}><Reply /> Reply</Item>
      {!mine && group && <Item onSelect={() => toast("Private reply to " + message.from)}><UserRoundPen /> Reply privately</Item>}
      {!mine && group && onMessageAuthor && <Item onSelect={onMessageAuthor}><MessageSquareText /> Message {message.from}</Item>}
      {text && (
        <Item onSelect={() => { void navigator.clipboard?.writeText(text); toast("Message copied") }}>
          <Copy /> Copy
        </Item>
      )}
      {onReact && <Item onSelect={onReact}><Smile /> React</Item>}
      {message.kind === "sticker" && (
        /* WAWebMessageGroupedSticker / WAWebMediaStickerPack sticker options */
        <>
          <Item
            onSelect={() =>
              message.from === "me"
                ? toast("Added to Favorites")
                : /* WAWebShowExternalStickerFavoriteErrorToast: received stickers from other apps */
                  toast.error("Couldn't add this sticker to favorites. Please try again.")
            }
          >
            <Star /> Add to Favorites
          </Item>
          <Item onSelect={() => toast("Sticker image copied")}><Copy /> Copy sticker image</Item>
          <Item onSelect={() => toast("Sticker pack would open here")}><Package /> View sticker pack</Item>
        </>
      )}
      <Item onSelect={() => (onForward ? onForward() : toast("Forward"))}><Forward /> Forward</Item>
      {mine && <Item onSelect={() => (onPin ? onPin() : toast("Message pinned"))}><Pin /> Pin</Item>}
      {mine && text && onAskAI && <Item onSelect={onAskAI}><Sparkles /> Ask Meta AI</Item>}
      <Item onSelect={() => toast("Message starred")}><Star /> Star</Item>
      {mine && message.kind === "text" && onEdit && <Item onSelect={onEdit}><Pencil /> Edit</Item>}
      {message.disappearing && onKeep && <Item onSelect={onKeep}><Bookmark /> Keep</Item>}
      {!mine && onAdminReview && <Item onSelect={onAdminReview}><ShieldAlert /> Send for admin review</Item>}
      {onViewReplies && <Item onSelect={onViewReplies}><MessagesSquare /> View replies</Item>}
      {!mine && message.kind === "text" && onSearchWeb && kind === "dropdown" && <Item onSelect={onSearchWeb}><Search /> Search web</Item>}
      <Sep />
      {!mine && onReport && (
        <Item variant="destructive" onSelect={onReport}><ThumbsDown /> Report</Item>
      )}
      <Item
        variant={mine ? "destructive" : "default"}
        onSelect={onDelete}
      >
        <Trash2 /> Delete
      </Item>
    </Content>
  )
}

function ReactButton({ onPick, onReply }: { onPick: (emoji: string) => void; onReply?: () => void }) {
  const [open, setOpen] = React.useState(false)
  const [full, setFull] = React.useState(false)
  return (
    <div className="relative flex shrink-0 gap-1 opacity-0 transition-opacity group-hover/row:opacity-100 has-[[aria-expanded=true]]:opacity-100">
      {/* WAWebMessageHoverBar */}
      {onReply && (
        <button
          type="button"
          aria-label="Reply to message"
          onClick={onReply}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system text-muted-foreground shadow-wa-bubble hover:text-foreground"
        >
          <Reply className="size-[18px]" />
        </button>
      )}
      <button
        type="button"
        aria-label="React to message"
        title="Add reaction"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system text-muted-foreground shadow-wa-bubble hover:text-foreground"
      >
        <Smile className="size-[18px]" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <ReactionPicker
            className="absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2"
            onSelect={(e) => {
              onPick(e)
              setOpen(false)
            }}
            onMore={() => {
              setOpen(false)
              setFull(true)
            }}
          />
        </>
      )}
      {full && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setFull(false)} />
          <div className="absolute bottom-full left-1/2 z-30 mb-2 w-[340px] -translate-x-1/2 overflow-hidden rounded-2xl bg-popover shadow-wa-menu">
            <EmojiPicker
              variant="reaction"
              className="h-[320px]"
              onSelect={(e) => {
                onPick(e)
                setFull(false)
              }}
            />
          </div>
        </>
      )}
    </div>
  )
}

/** ic-archive */
function ArchiveGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M5 21c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6.5c0-.25.04-.47.13-.67.08-.2.19-.4.32-.58l1.4-1.7c.13-.18.3-.32.5-.41.2-.1.42-.14.65-.14h12c.23 0 .45.05.65.14.2.09.37.23.5.41l1.4 1.7c.13.18.24.38.32.58.09.2.13.42.13.67V19c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H5Zm.4-15h13.2l-.85-1H6.25L5.4 6ZM5 19h14V8H5v11Zm7-1.43c.13 0 .26-.02.38-.06a.88.88 0 0 0 .32-.21l2.6-2.6a.95.95 0 0 0 .27-.7.96.96 0 0 0-.27-.7.95.95 0 0 0-.7-.28c-.28 0-.52.1-.7.28l-.9.9V11c0-.28-.1-.52-.29-.71A.97.97 0 0 0 12 10c-.28 0-.52.1-.71.29A.94.94 0 0 0 11 11v3.2l-.9-.9a.95.95 0 0 0-.7-.28.95.95 0 0 0-.97.97c0 .3.09.53.27.71l2.6 2.6c.1.1.2.17.32.21.12.04.25.06.38.06Z" />
    </svg>
  )
}
