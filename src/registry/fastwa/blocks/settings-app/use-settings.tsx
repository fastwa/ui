"use client"

import * as React from "react"
import {
  AUTO_DOWNLOAD_DEFAULT,
  type BlurPreset,
  type Page,
  PAGES,
  type SubPage,
  SUBPAGES,
  VISIBILITY,
  type VisibilityKey,
} from "./data"

/** State and actions of the settings app, shared with every part through context. */
export function useSettingsState() {
  const [page, setPage] = React.useState<Page>("root")
  const [query, setQuery] = React.useState("")
  const [ephemeralNux, setEphemeralNux] = React.useState(false)
  const [dialog, setDialog] = React.useState<
    | null
    | "disappearing"
    | "theme"
    | "logout"
    | "tone"
    | "groupTone"
    | "upload"
    | "screening"
    | "statusTone"
    | "language"
    | "lockWhen"
  >(null)
  /** Help and profile dialogs: feedback, what's new, support chat, profile photo, wallpaper. */
  const [helpDialog, setHelpDialog] = React.useState<
    null | "feedback" | "whatsNew" | "support" | "photo" | "wallpaper"
  >(null)
  const [feedback, setFeedback] = React.useState("")
  const [hasPhoto, setHasPhoto] = React.useState(false)
  const [wallpaper, setWallpaper] = React.useState("#efeae2")
  const [language, setLanguage] = React.useState("Phone's language")
  const [lockWhen, setLockWhen] = React.useState("After 1 minute")
  /** Test notification states. */
  const [testState, setTestState] = React.useState<"idle" | "sent">("idle")
  const [shortcuts, setShortcuts] = React.useState(false)
  const [s, setS] = React.useState({
    name: "Me",
    about: "Available",
    lastSeen: "My contacts",
    photo: "Everyone",
    aboutVis: "Everyone",
    groups: "Everyone",
    status: "My contacts",
    silenceUnknown: false,
    autoplay: true,
    emoji: true,
    hdUpload: false,
    groupMuted: true,
    outgoingSounds: true,
    backgroundSync: false,
    tone: "Default",
    groupNotifications: true,
    groupTone: "Default",
    groupSounds: true,
    /** "On", "Off" or an "Off for …" duration. */
    callNotifications: "On",
    callSounds: true,
    offlineCalls: true,
    statusNotifications: true,
    statusTone: "Default",
    disappearing: "Off",
    theme: "System default",
    readReceipts: true,
    securityNotifications: true,
    enterIsSend: true,
    spellCheck: true,
    messageNotifications: true,
    previews: true,
    reactions: true,
    sounds: true,
  })
  /** Notification banners on the settings root. */
  const [chooseBanner, setChooseBanner] = React.useState(true)
  const [autoDownload, setAutoDownload] = React.useState(AUTO_DOWNLOAD_DEFAULT)
  const [downloadQuality, setDownloadQuality] = React.useState("Auto")
  /** History sync progress (demo value). */
  const [syncOpen, setSyncOpen] = React.useState(false)
  const syncProgress = 42
  /** Privacy screen. */
  const [privacyScreen, setPrivacyScreen] = React.useState(false)
  /** App lock. */
  const [appLock, setAppLock] = React.useState(false)
  const [lockDialog, setLockDialog] = React.useState<
    null | "setup" | "remove" | "done"
  >(null)
  const [pw, setPw] = React.useState({ a: "", b: "" })
  const [pwTouched, setPwTouched] = React.useState(false)
  const [notice, setNotice] = React.useState<
    null | "ban" | "strict" | "offline"
  >(null)
  const [offline, setOffline] = React.useState(false)
  const [blur, setBlur] = React.useState<{
    general: BlurPreset
    media: BlurPreset
  }>({ general: "Light", media: "Medium" })
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) =>
    setS((p) => ({ ...p, [k]: v }))

  const visible = PAGES.filter((p) =>
    `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase())
  )
  /** Contact picker for the "My contacts except..." option. */
  const [except, setExcept] = React.useState<VisibilityKey | null>(null)
  const [excluded, setExcluded] = React.useState<Record<string, string[]>>({})
  const isVisibility = page in VISIBILITY
  const sub = page in SUBPAGES ? SUBPAGES[page as SubPage] : null
  const title =
    page === "root"
      ? "Settings"
      : page === "profile"
        ? "Profile"
        : isVisibility
          ? VISIBILITY[page as VisibilityKey].title
          : sub
            ? sub.title
            : PAGES.find((p) => p.id === page)!.title

  return {
    page,
    setNotice,
    offline,
    setOffline,
    title,
    setPage,
    isVisibility,
    sub,
    chooseBanner,
    query,
    setChooseBanner,
    setQuery,
    s,
    visible,
    setSyncOpen,
    syncProgress,
    setShortcuts,
    setDialog,
    setHelpDialog,
    hasPhoto,
    set,
    language,
    downloadQuality,
    autoDownload,
    setAutoDownload,
    privacyScreen,
    appLock,
    setExcept,
    setPrivacyScreen,
    blur,
    setBlur,
    setLockDialog,
    lockWhen,
    testState,
    setTestState,
    setDownloadQuality,
    notice,
    dialog,
    setEphemeralNux,
    setLanguage,
    setLockWhen,
    lockDialog,
    setPw,
    setPwTouched,
    pw,
    setAppLock,
    pwTouched,
    ephemeralNux,
    syncOpen,
    except,
    excluded,
    setExcluded,
    helpDialog,
    feedback,
    setFeedback,
    setHasPhoto,
    wallpaper,
    setWallpaper,
    shortcuts,
  }
}

export const SettingsContext = React.createContext<ReturnType<
  typeof useSettingsState
> | null>(null)

export function useSettings() {
  const state = React.use(SettingsContext)
  if (!state) throw new Error("useSettings must be used inside SettingsApp")
  return state
}
