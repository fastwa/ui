"use client"

import * as React from "react"
import { type ChatThemeValue } from "@/registry/fastwa/ui/chat-theme"
import { toast } from "@/registry/fastwa/ui/toast"
import { type ComposerMedia } from "@/registry/fastwa/ui/media-composer"
import { type ButterKind } from "./butterbar"
import {
  type Chat,
  editWindowPassed,
  initialChats,
  initialMessages,
  type Message,
  type NewMessage,
  now,
  previewOf,
} from "./data"

/** State and actions of the chat app, shared with every part through context. */
export function useChatState() {
  const [chats, setChats] = React.useState(initialChats)
  const [activeId, setActiveId] = React.useState("1")
  const [filter, setFilter] = React.useState("all")
  const [callingBanner, setCallingBanner] = React.useState(true)
  const [notifBar, setNotifBar] = React.useState(true)
  const [callsNux, setCallsNux] = React.useState(true)
  /** Null = closed. Demo secret code is 1234. */
  const [lockCode, setLockCode] = React.useState<string | null>(null)
  const [lockError, setLockError] = React.useState(false)
  const [unmuteAsk, setUnmuteAsk] = React.useState(false)
  const [quarantine, setQuarantine] = React.useState(false)
  const [rsvp, setRsvp] = React.useState<
    Record<string, "going" | "maybe" | "not-going">
  >({})
  /** Message being edited or pinned. */
  const [editing, setEditing] = React.useState<{
    id: string
    text: string
  } | null>(null)
  const [pinning, setPinning] = React.useState<Message | null>(null)
  const [pinned, setPinned] = React.useState<string[]>([])
  const [editLimit, setEditLimit] = React.useState(false)
  const [pinFor, setPinFor] = React.useState("7 days")
  const [scheduling, setScheduling] = React.useState<string | null>(null)
  const [scheduledCount, setScheduledCount] = React.useState(1)
  const [scheduleLimit, setScheduleLimit] = React.useState(false)
  const [scheduleDate, setScheduleDate] = React.useState<Date | null>(null)
  const [moreLoaded, setMoreLoaded] = React.useState<
    "idle" | "loading" | "done"
  >("idle")
  const startEdit = (m: Message) => {
    if (m.kind !== "text") return
    // 15 minutes to edit; demo messages are older.
    if (!m.sentAt || editWindowPassed(m.sentAt)) return setEditLimit(true)
    setEditing({ id: m.id, text: m.text })
  }
  const [showArchived, setShowArchived] = React.useState(false)
  /** Locked chats, opened with the secret code. */
  const [showLocked, setShowLocked] = React.useState(false)
  const [lockedQuery, setLockedQuery] = React.useState("")
  const [codeSetup, setCodeSetup] = React.useState(false)
  /** Contact card details, or the choice between its numbers. */
  const [vcard, setVcard] = React.useState<null | {
    name: string
    choose: boolean
  }>(null)
  /** Replies to a message. */
  const [replies, setReplies] = React.useState<Message | null>(null)
  /** Edit contact drawer. */
  const [editContact, setEditContact] = React.useState<null | {
    name: string
    phone: string
    sync: boolean
  }>(null)
  const [editingSubject, setEditingSubject] = React.useState<string | null>(
    null
  )
  const [listItems, setListItems] = React.useState<string[]>([])
  const [listPicker, setListPicker] = React.useState(false)
  /** Messages being forwarded. */
  const [forwarding, setForwarding] = React.useState<null | {
    message: Message
    ids: string[]
  }>(null)
  const [listWidth, setListWidth] = React.useState<number | null>(null)
  const [openLink, setOpenLink] = React.useState<string | null>(null)
  const [listQuery, setListQuery] = React.useState("")
  /** Cart drawer, opened from the button over the conversation. */
  const [cartOpen, setCartOpen] = React.useState(false)
  const [cart, setCart] = React.useState([
    { id: "p1", name: "Fastwa T-shirt", price: 59.9, qty: 1 },
    { id: "p2", name: "Ceramic mug", price: 34.5, qty: 2 },
  ])
  const [pip, setPip] = React.useState<null | { title: string; url: string }>(
    null
  )
  const [recentSearches, setRecentSearches] = React.useState([
    "prototype",
    "meeting",
  ])
  /** Custom chat lists. */
  const [lists, setLists] = React.useState<
    { id: string; name: string; chatIds: string[] }[]
  >([{ id: "work", name: "Trabalho", chatIds: ["1", "4"] }])
  const [listEdit, setListEdit] = React.useState<{
    id: string
    name: string
  } | null>(null)
  /** Multi-select mode (Select chats). */
  const [selecting, setSelecting] = React.useState<string[] | null>(null)
  /** Message selection mode: Delete selects the message first. */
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
    | {
        kind: "docIssue"
        issue: "missing" | "harmful" | "unsupported" | "changed" | "pdf"
        name: string
      }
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
  /** Attach > Contact. */
  const [contactsOpen, setContactsOpen] = React.useState(false)
  const [membershipQs, setMembershipQs] = React.useState(false)
  const [memberTag, setMemberTag] = React.useState("")
  const [tagDraft, setTagDraft] = React.useState<string | null>(null)
  /** New group flow: pick members, then name it. */
  const [newGroup, setNewGroup] = React.useState<null | {
    step: "pick" | "name"
    ids: string[]
    name: string
  }>(null)
  /** Share message history, after picking members to add. */
  const [historyAdd, setHistoryAdd] = React.useState<null | { send: boolean }>(
    null
  )
  /** New contact form. */
  const [newContact, setNewContact] = React.useState<null | {
    first: string
    last: string
    country: string
    phone: string
    username: boolean
  }>(null)
  const [reportToo, setReportToo] = React.useState(false)
  const [keepStarred, setKeepStarred] = React.useState(true)
  /** Overlay while files are dragged over the conversation. */
  const [dragging, setDragging] = React.useState(false)
  const [callPick, setCallPick] = React.useState<string[]>([])
  const [messages, setMessages] = React.useState(initialMessages)
  const [draft, setDraft] = React.useState("")
  const [replyTo, setReplyTo] = React.useState<Message | null>(null)
  const [trayOpen, setTrayOpen] = React.useState(false)
  const [pollVariant, setPollVariant] = React.useState<"poll" | "quiz">("poll")
  const [atBottom, setAtBottom] = React.useState(true)
  const [panel, setPanel] = React.useState<
    | null
    | "info"
    | "search"
    | "media"
    | "permissions"
    | "theme"
    | { message: Message }
    | { flow: string }
    | { response: string }
  >(null)
  const [themes, setThemes] = React.useState<Record<string, ChatThemeValue>>({})
  /** "Advanced chat privacy". */
  const [limitSharing, setLimitSharing] = React.useState(false)
  /** End-to-end encryption dialog. */
  const [e2eOpen, setE2eOpen] = React.useState(false)
  /** Connection / sync butterbars above the chat list (demo switcher in the menu). */
  const [butter, setButter] = React.useState<ButterKind | null>(null)
  /** Disappearing-messages timer per chat and its first-use NUX. */
  const [ephemeral, setEphemeral] = React.useState<Record<string, string>>({})
  const [ephemeralPick, setEphemeralPick] = React.useState<string | null>(null)
  const [ephemeralNux, setEphemeralNux] = React.useState<string | null>(null)
  /** Shown the first time a message is kept. */
  const [kicNux, setKicNux] = React.useState<"unseen" | "open" | "seen">(
    "unseen"
  )
  const [descBanner, setDescBanner] = React.useState(true)
  const keep = (id: string) => {
    setMessages((ms) =>
      ms.map((x) =>
        x.id === id ? { ...x, kept: true, disappearing: false } : x
      )
    )
    if (kicNux === "unseen") setKicNux("open")
    else toast("Message kept")
  }
  const [perms, setPerms] = React.useState({
    editSettings: true,
    sendMessages: true,
    addMembers: true,
    inviteLink: true,
    approve: true,
    history: true,
  })
  const [approveConfirm, setApproveConfirm] = React.useState(false)
  const [newChat, setNewChat] = React.useState(false)
  const [cameraOpen, setCameraOpen] = React.useState(false)
  const [starredOpen, setStarredOpen] = React.useState(false)
  const [unstarAll, setUnstarAll] = React.useState(false)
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

  const visible = chats.filter(
    (c) =>
      (showLocked ||
        !listQuery.trim() ||
        c.name.toLowerCase().includes(listQuery.trim().toLowerCase())) &&
      (showLocked
        ? !!c.locked &&
          c.name.toLowerCase().includes(lockedQuery.trim().toLowerCase())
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
                            ? lists
                                .find((l) => `list:${l.id}` === filter)
                                ?.chatIds.includes(c.id)
                            : true)
  )

  const scrollToEnd = (smooth = false) => {
    const el = scrollRef.current
    if (el)
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth ? "smooth" : "auto",
      })
  }

  React.useEffect(() => {
    scrollToEnd()
  }, [messages])

  const recordingLive = recording != null && !recording.paused
  const previewPlaying = recording?.preview != null && recording.paused

  React.useEffect(() => {
    if (!recordingLive) return
    const id = setInterval(() => {
      setRecording(
        (r) =>
          r && {
            ...r,
            seconds: r.seconds + 0.1,
            levels: [...r.levels.slice(-120), 0.2 + Math.random() * 0.8],
          }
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

  const star = (ids: string[], starred: boolean) => {
    setMessages((ms) =>
      ms.map((x) => (ids.includes(x.id) ? { ...x, starred } : x))
    )
    toast(
      `${ids.length === 1 ? "Message" : `${ids.length} messages`} ${starred ? "starred" : "unstarred"}`
    )
  }

  const send = (m: NewMessage, quoted: Message | null = replyTo) => {
    const msg = {
      ...m,
      id: crypto.randomUUID(),
      from: "me",
      time: now(),
      status: "sent",
      sentAt: Date.now(),
      quote: quoted
        ? {
            author: quoted.from === "me" ? "You" : quoted.from,
            text: previewOf(quoted),
          }
        : undefined,
    } as Message
    setMessages((ms) => [...ms, msg])
    setChats((cs) =>
      cs.map((c) =>
        c.id === activeId
          ? {
              ...c,
              preview: previewOf(msg),
              previewStatus: "sent",
              time: msg.time,
              typing: false,
            }
          : c
      )
    )
    setReplyTo(null)
    // Simulate delivery receipts.
    setTimeout(
      () =>
        setMessages((ms) =>
          ms.map((x) => (x.id === msg.id ? { ...x, status: "delivered" } : x))
        ),
      900
    )
    setTimeout(
      () =>
        setMessages((ms) =>
          ms.map((x) => (x.id === msg.id ? { ...x, status: "read" } : x))
        ),
      2200
    )
  }

  /** Reactions added in this session are yours ("Click to remove" in the details pane). */
  const [myReactions, setMyReactions] = React.useState<Set<string>>(
    () => new Set()
  )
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
        return {
          ...m,
          reactions: has
            ? m.reactions!.filter((r) => r !== emoji)
            : [...(m.reactions ?? []), emoji],
        }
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

  return {
    chats,
    callsNux,
    setCallsNux,
    setConfirm,
    starredOpen,
    setNewChat,
    setStarredOpen,
    newChat,
    messages,
    setUnstarAll,
    unstarAll,
    setMessages,
    newContact,
    setNewContact,
    setActiveId,
    setNewGroup,
    listWidth,
    setListWidth,
    setSelecting,
    setShortcutsOpen,
    setButter,
    listQuery,
    setListQuery,
    filter,
    setFilter,
    lists,
    setListEdit,
    setLists,
    selecting,
    visible,
    updateChat,
    showLocked,
    setShowLocked,
    setLockedQuery,
    setCodeSetup,
    lockedQuery,
    showArchived,
    setShowArchived,
    setLockCode,
    butter,
    notifBar,
    setNotifBar,
    callingBanner,
    setCallingBanner,
    activeId,
    setChatClosed,
    setMsgSelect,
    setPanel,
    setChats,
    chatClosed,
    themes,
    active,
    setDragging,
    dragging,
    setMedia,
    send,
    pinned,
    setPinned,
    descBanner,
    setDescBanner,
    atBottom,
    scrollToEnd,
    setCartOpen,
    setDraft,
    setCallPick,
    callPick,
    setEphemeralPick,
    ephemeral,
    scheduledCount,
    setScheduleLimit,
    setScheduling,
    scrollRef,
    setAtBottom,
    moreLoaded,
    setMoreLoaded,
    setEphemeralNux,
    setHistoryAdd,
    react,
    setReplyTo,
    msgSelect,
    star,
    textareaRef,
    setReactFor,
    startEdit,
    setPinning,
    keep,
    setForwarding,
    setReplies,
    setOpenLink,
    setPip,
    setVcard,
    rsvp,
    setRsvp,
    setQuarantine,
    myReactions,
    recording,
    setRecording,
    draft,
    trayOpen,
    setTrayOpen,
    setPollVariant,
    setPollOpen,
    setContactsOpen,
    setCameraOpen,
    replyTo,
    cameraOpen,
    media,
    insertEmoji,
    panel,
    searchQuery,
    setSearchQuery,
    recentSearches,
    setRecentSearches,
    setThemes,
    perms,
    setPerms,
    setApproveConfirm,
    setMembershipQs,
    membershipQs,
    editContact,
    setEditContact,
    editingSubject,
    setEditingSubject,
    setLimitSharing,
    limitSharing,
    setTagDraft,
    memberTag,
    setUnmuteAsk,
    setE2eOpen,
    pollVariant,
    pollOpen,
    scheduling,
    scheduleDate,
    setScheduleDate,
    setScheduledCount,
    scheduleLimit,
    replies,
    reactFor,
    openLink,
    pip,
    editing,
    setEditing,
    editLimit,
    setEditLimit,
    pinning,
    pinFor,
    setPinFor,
    quarantine,
    shortcutsOpen,
    approveConfirm,
    e2eOpen,
    ephemeralPick,
    setEphemeral,
    ephemeralNux,
    kicNux,
    setKicNux,
    unmuteAsk,
    lockCode,
    setLockError,
    lockError,
    codeSetup,
    confirm,
    setReportToo,
    keepStarred,
    setKeepStarred,
    reportToo,
    listEdit,
    listItems,
    setListItems,
    setListPicker,
    listPicker,
    contactsOpen,
    tagDraft,
    setMemberTag,
    newGroup,
    historyAdd,
    vcard,
    cartOpen,
    cart,
    setCart,
    forwarding,
  }
}

export const ChatContext = React.createContext<ReturnType<
  typeof useChatState
> | null>(null)

export function useChat() {
  const state = React.use(ChatContext)
  if (!state) throw new Error("useChat must be used inside ChatApp")
  return state
}
