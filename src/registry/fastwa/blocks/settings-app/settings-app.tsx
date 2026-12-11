"use client"

import * as React from "react"
import { PhoneIncoming, Bell, CircleHelp, Keyboard, KeyRound, Lock, LogOut, Check, MessageSquareText, Pencil, RefreshCw, Users, Settings, Ban, Clock, ShieldCheck, EllipsisVertical, Palette, Phone, Camera, Trash2, Image as ImageIcon } from "lucide-react"

import { AlertBanner, AlertBannerContent, AlertBannerDescription, AlertBannerTitle } from "@/registry/fastwa/ui/alert-banner"
import { Avatar, AvatarFallback, getAvatarColor } from "@/registry/fastwa/ui/avatar"
import { ContactPicker } from "@/registry/fastwa/ui/contact-picker"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { Button } from "@/registry/fastwa/ui/button"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
  ListSection,
} from "@/registry/fastwa/ui/list"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Progress } from "@/registry/fastwa/ui/progress"
import { RadioGroup, RadioGroupItem, VisibilityOption } from "@/registry/fastwa/ui/radio-group"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { BlockingScreen, EmptyState } from "@/registry/fastwa/ui/empty-state"
import { Input } from "@/registry/fastwa/ui/input"
import { Separator } from "@/registry/fastwa/ui/separator"
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

type Page = "root" | "profile" | "account" | "privacy" | "chats" | "notifications" | "help" | VisibilityKey | SubPage
/** Drawers one level below a settings page. */
type SubPage = "security" | "appLock" | "blocked" | "privacyScreen" | "blurGeneral" | "blurMedia" | "privacyCalls" | "msgNotif" | "groupNotif" | "callsNotif" | "statusNotif" | "downloadQuality"
const SUBPAGES: Record<SubPage, { title: string; parent: Page }> = {
  privacyCalls: { title: "Calls", parent: "privacy" },
  privacyScreen: { title: "Privacy screen settings", parent: "privacy" },
  blocked: { title: "Blocked contacts", parent: "privacy" },
  blurGeneral: { title: "Blur level for general items", parent: "privacyScreen" },
  blurMedia: { title: "Blur level for media", parent: "privacyScreen" },
  msgNotif: { title: "Messages", parent: "notifications" },
  groupNotif: { title: "Groups", parent: "notifications" },
  callsNotif: { title: "Calls", parent: "notifications" },
  statusNotif: { title: "Status", parent: "notifications" },
  downloadQuality: { title: "Auto-download quality", parent: "chats" },
  security: { title: "Security notifications", parent: "account" },
  appLock: { title: "App lock", parent: "privacy" },
}
type VisibilityKey = "lastSeen" | "photo" | "aboutVis" | "groups" | "status"

const EXCEPT_CONTACTS = ["Ana Ribeiro", "Bruno Teixeira", "Carla Mendes", "Diego Martins", "Elisa Rocha", "Felipe Nunes", "Gabriela Dias"]

/** WAWebPrivacyVisibilityEditDrawer copy for each visibility setting. */
const VISIBILITY: Record<VisibilityKey, { title: string; heading: string; options: string[]; note?: string }> = {
  lastSeen: {
    title: "Last seen and online",
    heading: "Who can see my last seen",
    options: ["Everyone", "My contacts", "My contacts except...", "Nobody"],
    note: "If you don't share your last seen and online, you won't be able to see other people's last seen and online.",
  },
  photo: { title: "Profile picture", heading: "Who can see my profile picture", options: ["Everyone", "My contacts", "My contacts except...", "Nobody"] },
  aboutVis: { title: "About", heading: "Who can see my About", options: ["Everyone", "My contacts", "My contacts except...", "Nobody"] },
  groups: {
    title: "Groups",
    heading: "Who can add me to groups",
    options: ["Everyone", "My contacts", "My contacts except..."],
    note: "Admins who can't add you to a group will have the option to invite you privately instead.",
  },
  status: { title: "Status", heading: "Who can see my status updates", options: ["My contacts", "My contacts except...", "Only share with..."] },
}

/** Row icons use content-deemphasized (WAWebSettingsStepIcon); rows route to drawers or popups (WAWebSettingsPopupSteps). */
const PAGES: { id: Exclude<Page, "root" | "profile">; title: string; description: string; icon: React.ReactNode }[] = [
  { id: "account", title: "Account", description: "Security notifications, account info", icon: <KeyRound /> },
  { id: "privacy", title: "Privacy", description: "Blocked contacts, disappearing messages", icon: <Lock /> },
  { id: "chats", title: "Chats", description: "Theme, wallpaper, chat settings", icon: <MessageSquareText /> },
  { id: "notifications", title: "Notifications", description: "Message notifications", icon: <Bell /> },
  { id: "help", title: "Help", description: "Help center, contact us, privacy policy", icon: <CircleHelp /> },
]

/** Radio choice dialog used by "Last seen", "Theme", etc. (WAWebSettingsPopup: radio list + Confirm). */
function ChoiceDialog({
  open,
  onOpenChange,
  title,
  description,
  options,
  value,
  onChange,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  title: string
  description?: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  const [draft, setDraft] = React.useState(value)
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) setDraft(value)
        onOpenChange(o)
      }}
    >
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <RadioGroup value={draft} onValueChange={setDraft} className="gap-4">
          {options.map((o) => (
            <label key={o} className="flex cursor-pointer items-center gap-4 text-base">
              <RadioGroupItem value={o} />
              {o}
            </label>
          ))}
        </RadioGroup>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            onClick={() => {
              onChange(draft)
              onOpenChange(false)
            }}
          >
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * WAWebSettingsListGrid: ArrowUp/ArrowDown move focus between the rows and
 * switches of a settings drawer.
 */
function onSettingsGridKeyDown(e: React.KeyboardEvent<HTMLElement>) {
  if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-slot=list-item]:not(label), [role="switch"]:not([disabled]), [role="checkbox"]:not([disabled])')]
  const at = items.findIndex((el) => el === document.activeElement || el.contains(document.activeElement))
  const next = items[at === -1 ? 0 : Math.min(items.length - 1, Math.max(0, at + (e.key === "ArrowDown" ? 1 : -1)))]
  if (!next) return
  e.preventDefault()
  next.focus()
}

/** WAWebPrivacyModeBlurConfig presets (px) and per-category defaults. */
const BLUR_PRESETS = { Off: 0, Light: 4, Medium: 8, Strong: 20 } as const
type BlurPreset = keyof typeof BLUR_PRESETS

const AUTO_DOWNLOAD_QUALITY = [
  { value: "Auto", description: "Photos will be automatically downloaded in HD quality, but videos will not." },
  { value: "Standard quality", description: "You can choose which photos or videos to download in HD quality." },
  { value: "HD quality", description: "Photos and videos will be automatically downloaded in HD quality." },
]
const AUTO_DOWNLOAD_DEFAULT = { Photos: true, Audio: false, Videos: false, Documents: false }

function Toggle({
  title,
  description,
  checked,
  onCheckedChange,
  disabled,
}: {
  title: string
  description?: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <ListItem asChild>
      <label className={disabled ? "pointer-events-none opacity-60" : undefined}>
        <ListItemContent>
          <ListItemTitle>{title}</ListItemTitle>
          {description && <ListItemDescription>{description}</ListItemDescription>}
        </ListItemContent>
        <ListItemTrailing>
          <Switch checked={checked} disabled={disabled} onCheckedChange={onCheckedChange} />
        </ListItemTrailing>
      </label>
    </ListItem>
  )
}

function Choice({ title, value, onClick }: { title: string; value: string; onClick: () => void }) {
  return (
    <ListItem onClick={onClick}>
      <ListItemContent>
        <ListItemTitle>{title}</ListItemTitle>
        <ListItemDescription>{value}</ListItemDescription>
      </ListItemContent>
      <ListItemTrailing chevron />
    </ListItem>
  )
}

/**
 * Settings: profile row, searchable settings list and the sub-pages
 * (Profile, Account, Privacy, Chats, Notifications, Help) in the left
 * drawer, with radio-choice dialogs and the keyboard-shortcuts dialog.
 */
export function SettingsApp() {
  const [page, setPage] = React.useState<Page>("root")
  const [query, setQuery] = React.useState("")
  const [ephemeralNux, setEphemeralNux] = React.useState(false)
  const [dialog, setDialog] = React.useState<null | "disappearing" | "theme" | "logout" | "tone" | "groupTone" | "upload" | "screening" | "statusTone" | "language" | "lockWhen">(null)
  /** Help and profile dialogs: WAWebSendFeedbackModal, WAWebWhatsNewModal, WAWebSupportChatConfirmationModal, WDSDialogProfilePhoto, WAWebWallpaperDrawer. */
  const [helpDialog, setHelpDialog] = React.useState<null | "feedback" | "whatsNew" | "support" | "photo" | "wallpaper">(null)
  const [feedback, setFeedback] = React.useState("")
  const [hasPhoto, setHasPhoto] = React.useState(false)
  const [wallpaper, setWallpaper] = React.useState("#efeae2")
  const [language, setLanguage] = React.useState("Phone's language")
  const [lockWhen, setLockWhen] = React.useState("After 1 minute")
  /** WAWebDoNotDisturbSettings test-notification states. */
  const [testState, setTestState] = React.useState<"idle" | "sent">("idle")
  const [shortcuts, setShortcuts] = React.useState(false)
  const [s, setS] = React.useState({
    name: "Você",
    about: "Disponível",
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
    /** WAWebCallingNotificationsDropdown: "On", "Off" or an "Off for …" duration. */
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
  /** WAWebNotificationBanners on the settings root. */
  const [chooseBanner, setChooseBanner] = React.useState(true)
  /** WAWebAutoDownloadSettings + WAWebMediaAutoDownloadQualitySettings */
  const [autoDownload, setAutoDownload] = React.useState(AUTO_DOWNLOAD_DEFAULT)
  const [downloadQuality, setDownloadQuality] = React.useState("Auto")
  /** WAWebHistorySyncSettingItem progress (demo value). */
  const [syncOpen, setSyncOpen] = React.useState(false)
  const syncProgress = 42
  /** Privacy screen (WAWebPrivacyModeCustomizePanel / WAWebPrivacyModeBlurPresetDrawer). */
  const [privacyScreen, setPrivacyScreen] = React.useState(false)
  /** App lock (WAWebPasscodeSetup / WAWebPasscodeRemoval / WAWebAppLockConfirmationDialog). */
  const [appLock, setAppLock] = React.useState(false)
  const [lockDialog, setLockDialog] = React.useState<null | "setup" | "remove" | "done">(null)
  const [pw, setPw] = React.useState({ a: "", b: "" })
  const [pwTouched, setPwTouched] = React.useState(false)
  const [notice, setNotice] = React.useState<null | "ban" | "strict" | "offline">(null)
  const [offline, setOffline] = React.useState(false)
  const [blur, setBlur] = React.useState<{ general: BlurPreset; media: BlurPreset }>({ general: "Light", media: "Medium" })
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS((p) => ({ ...p, [k]: v }))

  const visible = PAGES.filter((p) => `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
  /** WAWebSelectContactsExceptModal for the "My contacts except..." option. */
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

  return (
    <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
      <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
        {page === "root" ? (
          <div className="flex h-16 shrink-0 items-center px-5">
            <PanelTitle className="flex-1">Settings</PanelTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Demo states"><EllipsisVertical /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setNotice("ban")}>Simulate temporary ban</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setNotice("strict")}>Simulate strict account settings</DropdownMenuItem>
                <DropdownMenuCheckboxItem checked={offline} onCheckedChange={setOffline}>Simulate no internet</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <SidePanelHeader title={title} variant="back" onClose={() => setPage(isVisibility ? "privacy" : sub ? sub.parent : "root")} />
        )}

        <div key={page} onKeyDown={onSettingsGridKeyDown} className="min-h-0 flex-1 overflow-y-auto duration-200 animate-in fade-in-0 slide-in-from-left-4">
          {page === "root" && (
            <>
              {chooseBanner && !query && (
                /* WAWebNotificationBanners */
                <AlertBanner variant="accent" className="mx-3 mb-2 w-auto" onDismiss={() => setChooseBanner(false)}>
                  <Bell />
                  <AlertBannerContent>
                    <AlertBannerTitle className="text-sm">Choose your notifications</AlertBannerTitle>
                    <AlertBannerDescription className="text-xs">Get notifications for messages, groups or your status.</AlertBannerDescription>
                    <button type="button" onClick={() => setPage("notifications")} className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
                      Choose now
                    </button>
                  </AlertBannerContent>
                </AlertBanner>
              )}
              <div className="px-3 pb-2">
                <SearchInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search settings" />
              </div>
              <List>
                {!query && (
                  <ListItem onClick={() => setPage("profile")} className="py-4">
                    <Avatar size="md"><AvatarFallback color="green">EU</AvatarFallback></Avatar>
                    <ListItemContent>
                      <ListItemTitle className="text-[17px]">{s.name}</ListItemTitle>
                      <ListItemDescription>{s.about}</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                )}
                {!query && <Separator className="my-1" />}
                {visible.map((p) => (
                  <ListItem key={p.id} onClick={() => setPage(p.id)}>
                    <ListItemIcon>{p.icon}</ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>{p.title}</ListItemTitle>
                      <ListItemDescription>{p.description}</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                ))}
                {!query && (
                  /* WAWebHistorySyncSettingItem */
                  <ListItem onClick={() => setSyncOpen(true)}>
                    <ListItemIcon><RefreshCw /></ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>Syncing older messages</ListItemTitle>
                      <ListItemDescription>{syncProgress}% complete</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                )}
                {(!query || "keyboard shortcuts".includes(query.toLowerCase())) && (
                  <ListItem onClick={() => setShortcuts(true)}>
                    <ListItemIcon><Keyboard /></ListItemIcon>
                    <ListItemContent><ListItemTitle>Keyboard shortcuts</ListItemTitle></ListItemContent>
                  </ListItem>
                )}
                {query && visible.length === 0 && !"keyboard shortcuts".includes(query.toLowerCase()) && (
                  <p className="flex flex-col items-center justify-center px-6 py-8 text-center text-sm break-words text-muted-foreground">
                    No results
                  </p>
                )}
                {!query && (
                  <>
                    <Separator className="my-1" />
                    <ListItem destructive onClick={() => setDialog("logout")}>
                      <ListItemIcon><LogOut /></ListItemIcon>
                      <ListItemContent><ListItemTitle>Log out</ListItemTitle></ListItemContent>
                    </ListItem>
                  </>
                )}
              </List>
            </>
          )}

          {page === "profile" && (
            <div className="flex flex-col">
              <div className="flex justify-center py-7">
                <button type="button" className="group/photo relative cursor-pointer rounded-full" onClick={() => setHelpDialog("photo")}>
                  <Avatar size="xl"><AvatarFallback color={hasPhoto ? "purple" : "green"}>EU</AvatarFallback></Avatar>
                  <span className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-black/50 text-xs text-white uppercase opacity-0 transition-opacity group-hover/photo:opacity-100">
                    Change profile photo
                  </span>
                </button>
              </div>
              {/* WAWebMeTabSpeechBubble */}
              <button
                type="button"
                aria-label="View about"
                onClick={() => document.getElementById("about-field")?.scrollIntoView({ block: "center" })}
                className="mx-auto -mt-3 mb-4 max-w-[80%] cursor-pointer truncate rounded-2xl rounded-tl-sm bg-wa-wash px-3 py-1.5 text-sm"
              >
                {s.about}
              </button>
              <EditableField label="Your name" value={s.name} onChange={(v) => set("name", v)} hint="This is not your username or PIN. This name will be visible to your contacts." />
              <div id="about-field" />
              <EditableField label="About" value={s.about} onChange={(v) => set("about", v)} />
            </div>
          )}

          {page === "account" && (
            <List>
              <Choice title="Security notifications" value={s.securityNotifications ? "On" : "Off"} onClick={() => setPage("security")} />
              <ListItem onClick={() => toast("Report requested")}>
                <ListItemContent>
                  <ListItemTitle>Request account info</ListItemTitle>
                  <ListItemDescription>Create a report of your account information and settings.</ListItemDescription>
                </ListItemContent>
              </ListItem>
            </List>
          )}

          {page === "privacy" && (
            <List>
              {/* WAWebGroupAddPrivacyTipBanner (WAWebPrivacyTipBanner) */}
              <AlertBanner variant="info" className="mx-3 mb-2 w-[calc(100%-1.5rem)]">
                <Users />
                <AlertBannerContent>
                  <AlertBannerTitle className="text-sm">Control who can add you to groups.</AlertBannerTitle>
                  <button type="button" onClick={() => setPage("groups")} className="self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
                    Review privacy settings
                  </button>
                </AlertBannerContent>
              </AlertBanner>
              <ListSection title="Who can see my personal info">
                <Choice title="Last seen and online" value={s.lastSeen} onClick={() => setPage("lastSeen")} />
                <Choice title="Profile picture" value={s.photo} onClick={() => setPage("photo")} />
                <Choice title="About" value={s.aboutVis} onClick={() => setPage("aboutVis")} />
                <Choice title="Status" value={s.status} onClick={() => setPage("status")} />
                <Toggle title="Read receipts" description="Let others see when you've read their messages. Always on for group chats." checked={s.readReceipts} onCheckedChange={(v) => set("readReceipts", v)} />
              </ListSection>
              <Separator />
              <ListSection title="Disappearing messages">
                {/* WAWebDefaultEphemeralityDrawer */}
                <Choice title="Default message timer" value={s.disappearing} onClick={() => setDialog("disappearing")} />
                <p className="px-6 pb-2 text-xs text-muted-foreground">
                  Start new chats with disappearing messages. You can also apply the timer to existing chats by selecting them.
                </p>
              </ListSection>
              <Separator />
              <Choice title="Groups" value={s.groups} onClick={() => setPage("groups")} />
              <Choice title="Calls" value={s.silenceUnknown ? "Silence unknown callers" : "Off"} onClick={() => setPage("privacyCalls")} />
              <Choice title="Privacy screen" value={privacyScreen ? "On" : "Off"} onClick={() => setPage("privacyScreen")} />
              <Choice title="Blocked contacts" value="0" onClick={() => setPage("blocked")} />
              <Choice title="App lock" value={appLock ? "On" : "Off"} onClick={() => setPage("appLock")} />
            </List>
          )}

          {isVisibility && (() => {
            const key = page as VisibilityKey
            const v = VISIBILITY[key]
            return (
              <div className="flex flex-col px-4 pt-2 pb-6">
                <p className="px-[2px] pb-2 text-sm font-medium text-muted-foreground">{v.heading}</p>
                <RadioGroup
                  value={s[key]}
                  onValueChange={(val) => {
                    if (val === "My contacts except...") setExcept(key)
                    else if (val.endsWith("...")) toast("Contact picker would open here")
                    set(key, val)
                  }}
                  className="gap-0"
                >
                  {v.options.map((o) => (
                    <VisibilityOption key={o} value={o} title={o} />
                  ))}
                </RadioGroup>
                {v.note && <p className="mt-3 px-4 text-sm text-muted-foreground">{v.note}</p>}
              </div>
            )
          })()}

          {page === "chats" && (
            <List>
              <ListSection title="Display">
                <Choice title="Theme" value={s.theme} onClick={() => setDialog("theme")} />
                <ListItem onClick={() => setHelpDialog("wallpaper")}>
                  <ListItemContent><ListItemTitle>Wallpaper</ListItemTitle></ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
                <Choice title="Language" value={language} onClick={() => setDialog("language")} />
              </ListSection>
              <Separator />
              <ListSection title="Chat settings">
                <Toggle title="Spell check" description="Check spelling while typing" checked={s.spellCheck} onCheckedChange={(v) => set("spellCheck", v)} />
                <Toggle title="Replace text with emoji" description="Emoji will replace specific text as you type" checked={s.emoji} onCheckedChange={(v) => set("emoji", v)} />
                <Toggle title="Enter is send" description="Enter key will send your message" checked={s.enterIsSend} onCheckedChange={(v) => set("enterIsSend", v)} />
                <Toggle title="Autoplay animated images" description="Make emojis and GIFs move automatically" checked={s.autoplay} onCheckedChange={(v) => set("autoplay", v)} />
              </ListSection>
              <Separator />
              {/* WAWebMediaUploadQualitySettings */}
              <ListSection title="Media quality">
                <Choice title="Media upload quality" value={s.hdUpload ? "HD quality" : "Standard quality"} onClick={() => setDialog("upload")} />
                <Choice title="Auto-download quality" value={downloadQuality} onClick={() => setPage("downloadQuality")} />
              </ListSection>
              <Separator />
              {/* WAWebAutoDownloadSettings (rows follow WAWebSettingsCheckList: label left, checkbox right) */}
              <ListSection title="Media auto-download">
                {(Object.keys(autoDownload) as (keyof typeof autoDownload)[]).map((k) => (
                  <ListItem key={k} asChild>
                    <label>
                      <ListItemContent><ListItemTitle>{k}</ListItemTitle></ListItemContent>
                      <ListItemTrailing>
                        <Checkbox checked={autoDownload[k]} onCheckedChange={(v) => setAutoDownload((a) => ({ ...a, [k]: !!v }))} />
                      </ListItemTrailing>
                    </label>
                  </ListItem>
                ))}
                <p className="px-6 py-2 text-sm text-muted-foreground">Voice messages are always automatically downloaded for the best communication experience.</p>
                <button
                  type="button"
                  disabled={Object.entries(autoDownload).every(([k, v]) => AUTO_DOWNLOAD_DEFAULT[k as keyof typeof AUTO_DOWNLOAD_DEFAULT] === v)}
                  onClick={() => setAutoDownload(AUTO_DOWNLOAD_DEFAULT)}
                  className="cursor-pointer px-6 py-2 text-left text-sm text-wa-action-emphasized hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
                >
                  Reset auto-download settings
                </button>
              </ListSection>
            </List>
          )}

          {page === "notifications" && (
            <List>
              <ListSection title="Notifications">
                <Choice title="Messages" value={s.messageNotifications ? `On · ${s.tone}` : "Off"} onClick={() => setPage("msgNotif")} />
                <Choice title="Groups" value={s.groupNotifications ? `On · ${s.groupTone}` : "Off"} onClick={() => setPage("groupNotif")} />
                <Choice title="Calls" value={s.callNotifications} onClick={() => setPage("callsNotif")} />
                <Choice title="Status" value={s.statusNotifications ? `On · ${s.statusTone}` : "Off"} onClick={() => setPage("statusNotif")} />
                <Toggle title="Show previews" description="Preview message text inside message notifications." checked={s.previews} onCheckedChange={(v) => set("previews", v)} />
                <Toggle title="Show reaction notifications" checked={s.reactions} onCheckedChange={(v) => set("reactions", v)} />
              </ListSection>
              <Separator />
              <ListSection title="Sounds">
                <Toggle title="Outgoing sounds" description="Play sound for outgoing messages" checked={s.outgoingSounds} onCheckedChange={(v) => set("outgoingSounds", v)} />
              </ListSection>
              <Separator />
              <Toggle title="Group muted chats" description="Muted chats are grouped together in the chat list." checked={s.groupMuted} onCheckedChange={(v) => set("groupMuted", v)} />
              <Separator />
              <Toggle title="Background sync" description="Get faster performance by syncing messages in the background." checked={s.backgroundSync} onCheckedChange={(v) => set("backgroundSync", v)} />
              {/* WAWebNotReceivingNotificationsBanner + DoNotDisturbSettings test flow */}
              <div className="mx-4 my-3 flex flex-col items-start gap-3 rounded-xl bg-wa-wash p-4">
                {testState === "idle" ? (
                  <>
                    <span className="text-base">Not receiving notifications?</span>
                    <p className="text-sm text-muted-foreground">
                      To get notifications, make sure they’re allowed in your browser and device settings.{" "}
                      <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">Learn more</a>
                    </p>
                    <Button variant="tonal" size="sm" onClick={() => setTestState("sent")}>Send test notification</Button>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-2 text-base"><Check className="size-5 text-primary" />Test successful</span>
                    <p className="text-sm text-muted-foreground">Not seeing a notification?</p>
                    <div className="flex gap-2">
                      <Button variant="tonal" size="sm" onClick={() => toast("Test notification sent")}>Send again</Button>
                      <Button variant="outline" size="sm" onClick={() => toast("Device settings would open here")}>Open device settings</Button>
                    </div>
                  </>
                )}
              </div>
            </List>
          )}

          {page === "blocked" && (
            /* WAWebBlockedDrawer empty state (WAWebEmptyState) */
            <EmptyState
              compact
              icon={<Ban />}
              title="No blocked contacts yet"
              description="Blocked contacts will no longer be able to call you or send you messages"
              action={<Button variant="tonal" onClick={() => toast("Contact picker would open here")}>Add blocked contact</Button>}
            />
          )}

          {page === "privacyScreen" && (
            /* WAWebPrivacyModeCustomizePanel */
            <List>
              <Toggle title="Privacy screen" description="Blur messages and media on screen. Hover to reveal content." checked={privacyScreen} onCheckedChange={setPrivacyScreen} />
              <Choice title="Blur level for general items" value={blur.general} onClick={() => setPage("blurGeneral")} />
              <Choice title="Blur level for media" value={blur.media} onClick={() => setPage("blurMedia")} />
              <div className="mx-6 my-4 flex flex-col gap-2 rounded-xl bg-wa-wash p-4" aria-label="Preview">
                <span
                  className="w-fit rounded-lg bg-background px-3 py-1.5 text-sm shadow-wa-bubble transition-[filter] hover:!blur-none"
                  style={{ filter: privacyScreen ? `blur(${BLUR_PRESETS[blur.general]}px)` : undefined }}
                >
                  Feira no sábado às 8h 🥕
                </span>
                <span
                  className="h-20 w-32 rounded-lg bg-gradient-to-br from-wa-avatar-green to-wa-avatar-cobalt transition-[filter] hover:!blur-none"
                  style={{ filter: privacyScreen ? `blur(${BLUR_PRESETS[blur.media]}px)` : undefined }}
                />
              </div>
            </List>
          )}

          {(page === "blurGeneral" || page === "blurMedia") && (
            /* WAWebPrivacyModeBlurPresetDrawer */
            <RadioGroup
              aria-label={page === "blurGeneral" ? "Blur level for general items" : "Blur level for media"}
              value={page === "blurGeneral" ? blur.general : blur.media}
              onValueChange={(v) => setBlur((b) => ({ ...b, [page === "blurGeneral" ? "general" : "media"]: v as BlurPreset }))}
              className="gap-0 px-[30px] py-2"
            >
              {(Object.keys(BLUR_PRESETS) as BlurPreset[]).map((p) => (
                <VisibilityOption key={p} value={p} title={p} />
              ))}
            </RadioGroup>
          )}

          {page === "privacyCalls" && (
            /* WAWebPrivacySettingsCallsDrawer */
            <List>
              <Toggle
                title="Silence unknown callers"
                description="Calls from unknown numbers will be silenced. They will still be shown in the Calls tab and in your notifications."
                checked={s.silenceUnknown}
                onCheckedChange={(v) => set("silenceUnknown", v)}
              />
              <button type="button" onClick={() => toast("Help article would open here")} className="cursor-pointer px-6 py-2 text-sm text-wa-link hover:underline">
                Learn more
              </button>
              <Separator className="my-2" />
              <ListItem onClick={() => setDialog("screening")}>
                <ListItemContent>
                  <ListItemTitle>Call screening</ListItemTitle>
                  <ListItemDescription>Know why someone&apos;s calling</ListItemDescription>
                </ListItemContent>
                <ListItemTrailing chevron />
              </ListItem>
            </List>
          )}

          {(page === "msgNotif" || page === "groupNotif") && (
            /* WAWebDirectMessagesNotificationsDrawer / WAWebGroupMessagesNotificationsDrawer (WAWebGranularNotificationsDrawer) */
            <List>
              <Toggle
                title="Show notifications"
                checked={page === "msgNotif" ? s.messageNotifications : s.groupNotifications}
                onCheckedChange={(v) => set(page === "msgNotif" ? "messageNotifications" : "groupNotifications", v)}
              />
              <Toggle
                title="Play sound"
                checked={page === "msgNotif" ? s.sounds : s.groupSounds}
                onCheckedChange={(v) => set(page === "msgNotif" ? "sounds" : "groupSounds", v)}
              />
              <Choice
                title="Notification tone"
                value={page === "msgNotif" ? s.tone : s.groupTone}
                onClick={() => setDialog(page === "msgNotif" ? "tone" : "groupTone")}
              />
            </List>
          )}

          {page === "callsNotif" && (
            /* WAWebCallsNotificationsDrawer: WAWebCallingNotificationsDropdown + WAWebCallingNotificationsSection + WAWebOfflineCallNotificationsToggle */
            <List>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <ListItem aria-label={`Calls: ${s.callNotifications}`}>
                    <ListItemContent>
                      <ListItemTitle>Calls</ListItemTitle>
                      <ListItemDescription>{s.callNotifications}</ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {s.callNotifications === "On" ? (
                    <>
                      <DropdownMenuLabel>Turn off for</DropdownMenuLabel>
                      {["30 minutes", "1 hour", "8 hours", "24 hours", "7 days", "Always"].map((d) => (
                        <DropdownMenuItem key={d} onSelect={() => set("callNotifications", d === "Always" ? "Off" : `Off for ${d}`)}>{d}</DropdownMenuItem>
                      ))}
                    </>
                  ) : (
                    <DropdownMenuItem onSelect={() => set("callNotifications", "On")}>Turn on</DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              <Toggle
                title="Incoming calls"
                description="Show notifications for incoming calls"
                checked={s.callNotifications === "On"}
                onCheckedChange={(v) => set("callNotifications", v ? "On" : "Off")}
              />
              <Toggle title="Play sounds for incoming calls" checked={s.callSounds} onCheckedChange={(v) => set("callSounds", v)} />
              <Toggle
                title="Get call notifications when WhatsApp is closed"
                checked={s.callNotifications === "On" && s.offlineCalls}
                disabled={s.callNotifications !== "On"}
                onCheckedChange={(v) => set("offlineCalls", v)}
              />
            </List>
          )}

          {page === "downloadQuality" && (
            /* WAWebMediaAutoDownloadQualitySettings (WAWebPrivacyVisibilityOption rows, 30px inline padding) */
            <RadioGroup value={downloadQuality} onValueChange={setDownloadQuality} className="gap-0 px-[30px] py-2">
              {AUTO_DOWNLOAD_QUALITY.map((o) => (
                <VisibilityOption key={o.value} value={o.value} title={o.value} description={o.description} />
              ))}
            </RadioGroup>
          )}

          {page === "statusNotif" && (
            /* WAWebStatusUpdatesNotificationsDrawer */
            <List>
              <Toggle title="Show notifications" checked={s.statusNotifications} onCheckedChange={(v) => set("statusNotifications", v)} />
              <Choice title="Notification tone" value={s.statusTone} onClick={() => setDialog("statusTone")} />
            </List>
          )}

          {page === "security" && (
            /* WAWebSecurityDrawer */
            <div className="flex flex-col">
              <div className="flex flex-col items-center gap-3 px-8 py-6 text-center">
                <span className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized"><Lock className="size-9" /></span>
                <p className="text-sm text-muted-foreground">
                  Messages and calls in end-to-end encrypted chats stay between you and the people you choose. Not even WhatsApp can read or listen to them.
                </p>
              </div>
              <List>
                <Toggle title="Show security notifications on this computer" description="Get notified when your security code changes for a contact's phone in an end-to-end encrypted chat." checked={s.securityNotifications} onCheckedChange={(v) => set("securityNotifications", v)} />
              </List>
            </div>
          )}

          {page === "appLock" && (
            /* WAWebScreenLockDrawer */
            <div className="flex flex-col">
              <div className="flex flex-col items-center gap-3 px-8 py-6 text-center">
                <span className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized"><Lock className="size-9" /></span>
                <p className="text-base font-medium">Use App lock for privacy</p>
                <p className="text-sm text-muted-foreground">Require a password to unlock WhatsApp on this computer.</p>
              </div>
              <List>
                <Toggle title={appLock ? "Lock with a password" : "Enable app lock"} checked={appLock} onCheckedChange={() => setLockDialog(appLock ? "remove" : "setup")} />
                {appLock && <Choice title="When to lock" value={lockWhen} onClick={() => setDialog("lockWhen")} />}
              </List>
            </div>
          )}

          {page === "help" && (
            <List>
              {["Help center", "Contact us", "Terms and Privacy Policy", "Licenses"].map((t) => (
                <ListItem key={t} onClick={() => (t === "Contact us" ? (offline ? setNotice("offline") : setHelpDialog("support")) : toast(t))}>
                  <ListItemContent><ListItemTitle>{t}</ListItemTitle></ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
              ))}
              {/* WAWebHelpDrawer */}
              <ListItem onClick={() => setHelpDialog("feedback")}>
                <ListItemContent>
                  <ListItemTitle>Help and feedback</ListItemTitle>
                  <ListItemDescription>Technical issues, suggestions</ListItemDescription>
                </ListItemContent>
                <ListItemTrailing chevron />
              </ListItem>
              <ListItem onClick={() => setHelpDialog("whatsNew")}>
                <ListItemContent><ListItemTitle>What&apos;s new</ListItemTitle></ListItemContent>
                <ListItemTrailing chevron />
              </ListItem>
            </List>
          )}
        </div>
      </aside>

      {notice === "ban" || notice === "strict" ? (
        <main className="flex flex-1">
          {notice === "ban" ? (
            /* WAWebTempBanScreen */
            <BlockingScreen
              icon={<Clock />}
              title="You'll be able to use WhatsApp again in 23 hours"
              actions={
                <>
                  <Button variant="outline" onClick={() => toast("Learn more")}>Learn more</Button>
                  <Button onClick={() => setNotice(null)}>Log out</Button>
                </>
              }
            >
              You&apos;re temporarily banned from WhatsApp because you sent the same message to too many people.
            </BlockingScreen>
          ) : (
            /* WAWebDefenseModeLockedInterstitial */
            <BlockingScreen icon={<ShieldCheck />} title="Strict account settings is on" actions={<Button onClick={() => setNotice(null)}>OK</Button>}>
              To change these settings, turn strict account settings off on your primary device.{" "}
              <button type="button" className="cursor-pointer text-wa-link hover:underline" onClick={() => toast("Learn more")}>Learn more</button>
            </BlockingScreen>
          )}
        </main>
      ) : (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash text-center">
        <Settings className="size-16 text-muted-foreground" />
        <h2 className="text-[32px] leading-10 font-light">{title}</h2>
      </main>
      )}

      <ChoiceDialog open={dialog === "disappearing"} onOpenChange={(o) => !o && setDialog(null)} title="Default message timer" description="When turned on, all new individual chats will start with disappearing messages set to the duration you select. This setting will not affect your existing chats." options={["24 hours", "7 days", "90 days", "Off"]} value={s.disappearing} onChange={(v) => {
        if (offline) return toast.error("Couldn't change disappearing messages duration", { description: "You can't change this setting because you're not connected to the internet. Check your internet and try again." })
        if (s.disappearing === "Off" && v !== "Off") setEphemeralNux(true)
        set("disappearing", v)
      }} />
      {/* WAWebEphemeralNux */}
      <Dialog open={ephemeralNux} onOpenChange={setEphemeralNux}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Get started with disappearing messages</DialogTitle>
            <DialogDescription>
              This setting doesn&apos;t affect your existing chats or any messages already saved to your device. Remember, people may find other ways to save messages.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebLanguageDrawer */}
      <ChoiceDialog open={dialog === "language"} onOpenChange={(o) => !o && setDialog(null)} title="Language" description="Use this setting to override the language from your phone" options={["Phone's language", "English", "Português (Brasil)", "Español", "Français"]} value={language} onChange={setLanguage} />
      <ChoiceDialog open={dialog === "lockWhen"} onOpenChange={(o) => !o && setDialog(null)} title="When to lock" options={["After 1 minute", "After 15 minutes", "After 1 hour"]} value={lockWhen} onChange={setLockWhen} />
      <ChoiceDialog open={dialog === "tone"} onOpenChange={(o) => !o && setDialog(null)} title="Notification tone" options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]} value={s.tone} onChange={(v) => set("tone", v)} />
      <ChoiceDialog open={dialog === "groupTone"} onOpenChange={(o) => !o && setDialog(null)} title="Group notification tone" options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]} value={s.groupTone} onChange={(v) => set("groupTone", v)} />
      {/* WAWebCallScreeningIntroDialog */}
      <Dialog
        open={lockDialog !== null}
        onOpenChange={(o) => {
          if (!o) setLockDialog(null)
          setPw({ a: "", b: "" })
          setPwTouched(false)
        }}
      >
        <DialogContent className="sm:max-w-[420px]">
          {lockDialog === "setup" && (() => {
            const err = (pw.a.length < 6 || pw.a.length > 128 ? "Password must be 6-128 characters." : !/^[ -~]*$/.test(pw.a) ? "Password can only contain letters, numbers and common punctuation." : pw.a !== pw.b ? "Passwords must match." : null)
            return (
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  setPwTouched(true)
                  if (err) return
                  setAppLock(true)
                  setLockDialog("done")
                }}
              >
                <DialogHeader>
                  <DialogTitle>Set device password</DialogTitle>
                </DialogHeader>
                <Input type="password" aria-label="Enter password" placeholder="Enter password" value={pw.a} onChange={(e) => setPw({ ...pw, a: e.target.value })} />
                <Input type="password" aria-label="Re-enter password" placeholder="Re-enter password" value={pw.b} onChange={(e) => setPw({ ...pw, b: e.target.value })} />
                {pwTouched && err && <p className="text-sm text-wa-negative-emphasized">{err}</p>}
                <DialogFooter>
                  <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                  <Button type="submit" disabled={!pw.a || !pw.b}>Set password</Button>
                </DialogFooter>
              </form>
            )
          })()}
          {lockDialog === "remove" && (
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                setAppLock(false)
                setLockDialog(null)
              }}
            >
              <DialogHeader>
                <DialogTitle>Enter existing password</DialogTitle>
                <DialogDescription>To turn off App lock, enter your existing password.</DialogDescription>
              </DialogHeader>
              <Input type="password" aria-label="Enter password" placeholder="Enter password" value={pw.a} onChange={(e) => setPw({ ...pw, a: e.target.value })} />
              <DialogFooter>
                <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                <Button type="submit" disabled={!pw.a}>OK</Button>
              </DialogFooter>
            </form>
          )}
          {lockDialog === "done" && (
            <>
              <DialogHeader>
                <DialogTitle>Password set</DialogTitle>
                <DialogDescription>You can lock WhatsApp from the Chats menu. Update app lock anytime in Settings &gt; Privacy &gt; App lock.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setLockDialog(null)}>Done</Button>
                <Button
                  onClick={() => {
                    setLockDialog(null)
                    toast("WhatsApp locked")
                  }}
                >
                  Lock now
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* WAWebSupportOfflinePopUp */}
      <Dialog open={notice === "offline"} onOpenChange={(o) => !o && setNotice(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>No internet</DialogTitle>
            <DialogDescription>To chat with WhatsApp Support, check your internet connection and try again.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === "screening"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <div className="flex items-center justify-center px-6 py-4">
            <div className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
              <PhoneIncoming className="size-10" />
            </div>
          </div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>Know why someone&apos;s calling</DialogTitle>
            <DialogDescription>
              Screening is available on your <strong className="font-medium text-foreground">mobile device</strong>.
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-4 py-2 text-sm">
            <li className="flex gap-3"><MessageSquareText className="size-5 shrink-0 text-muted-foreground" />Unknown callers say who they are and why they&apos;re calling</li>
            <li className="flex gap-3"><Bell className="size-5 shrink-0 text-muted-foreground" />Read what they say while your phone rings</li>
          </ul>
          <DialogFooter>
            <DialogClose asChild><Button className="w-full">OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={syncOpen} onOpenChange={setSyncOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Syncing older messages</DialogTitle>
            <DialogDescription>
              Keep WhatsApp open on your phone while syncing older messages. To see your full chat history, check your phone.
            </DialogDescription>
          </DialogHeader>
          <Progress value={syncProgress} />
          <p className="text-sm text-muted-foreground">{syncProgress}% complete</p>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ChoiceDialog open={dialog === "statusTone"} onOpenChange={(o) => !o && setDialog(null)} title="Status notification tone" options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]} value={s.statusTone} onChange={(v) => set("statusTone", v)} />
      <ChoiceDialog open={dialog === "upload"} onOpenChange={(o) => !o && setDialog(null)} title="Media upload quality" description="Standard media uses less storage and is faster to send" options={["Standard quality", "HD quality"]} value={s.hdUpload ? "HD quality" : "Standard quality"} onChange={(v) => set("hdUpload", v === "HD quality")} />
      <ChoiceDialog open={dialog === "theme"} onOpenChange={(o) => !o && setDialog(null)} title="Choose theme" options={["Light", "Dark", "System default"]} value={s.theme} onChange={(v) => set("theme", v)} />
      <Dialog open={dialog === "logout"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Log out?</DialogTitle>
            <DialogDescription>Are you sure you want to log out?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <DialogClose asChild><Button variant="destructive" onClick={() => toast("Logged out")}>Log out</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={helpDialog !== null} onOpenChange={(o) => !o && setHelpDialog(null)}>
        <DialogContent className="sm:max-w-[440px]">
          {helpDialog === "feedback" && (
            /* WAWebSendFeedbackModal */
            <>
              <DialogHeader>
                <DialogTitle>Send feedback</DialogTitle>
                <DialogDescription>It helps make WhatsApp better for everyone. While we don&apos;t share updates on your feedback, it tells us what to improve next.</DialogDescription>
              </DialogHeader>
              <textarea
                aria-label="Feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Describe the technical issue or suggestion..."
                className="min-h-28 resize-none rounded-lg border bg-transparent p-3 text-sm outline-none focus:border-primary"
              />
              <p className="text-xs text-muted-foreground">By sending, you allow WhatsApp to review related technical info to help address your feedback.</p>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button
                  disabled={!feedback.trim()}
                  onClick={() => {
                    if (offline) toast.error("Couldn't send your feedback. Please try again.")
                    else toast("Thanks for your feedback")
                    setFeedback("")
                    setHelpDialog(null)
                  }}
                >
                  Send
                </Button>
              </DialogFooter>
            </>
          )}
          {helpDialog === "whatsNew" && (
            /* WAWebWhatsNewModal */
            <>
              <DialogHeader>
                <DialogTitle>What&apos;s new on WhatsApp Web</DialogTitle>
              </DialogHeader>
              <ul className="flex flex-col gap-4 text-sm">
                {[
                  [Palette, "Chat themes", "Pick colours and wallpapers for each chat."],
                  [Lock, "App lock", "Keep your chats private with a password on this computer."],
                  [Phone, "Calls on the web", "Make and join voice and video calls from your browser."],
                ].map(([I, t, d]) => {
                  const Icon = I as typeof Lock
                  return (
                    <li key={t as string} className="flex gap-3">
                      <Icon className="size-5 shrink-0 text-wa-action-emphasized" />
                      <span><span className="block font-medium">{t as string}</span><span className="text-muted-foreground">{d as string}</span></span>
                    </li>
                  )
                })}
              </ul>
              <DialogFooter>
                <DialogClose asChild><Button className="w-full">OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {helpDialog === "support" && (
            /* WAWebSupportChatConfirmationModal */
            <>
              <DialogHeader>
                <DialogTitle>Contact us</DialogTitle>
                <DialogDescription>WhatsApp Support has received your request and will start a chat with you shortly.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          )}
          {helpDialog === "photo" && (
            /* WDSDialogProfilePhoto */
            <>
              <DialogHeader>
                <DialogTitle>{hasPhoto ? "Edit photo" : "Add photo"}</DialogTitle>
              </DialogHeader>
              <List>
                <ListItem onClick={() => { setHasPhoto(true); setHelpDialog(null) }}>
                  <ListItemIcon><ImageIcon /></ListItemIcon>
                  <ListItemContent><ListItemTitle>Upload photo</ListItemTitle></ListItemContent>
                </ListItem>
                <ListItem onClick={() => { setHasPhoto(true); setHelpDialog(null) }}>
                  <ListItemIcon><Camera /></ListItemIcon>
                  <ListItemContent><ListItemTitle>Take photo</ListItemTitle></ListItemContent>
                </ListItem>
                {hasPhoto && (
                  <ListItem destructive onClick={() => { setHasPhoto(false); setHelpDialog(null) }}>
                    <ListItemIcon><Trash2 /></ListItemIcon>
                    <ListItemContent><ListItemTitle>Remove photo</ListItemTitle></ListItemContent>
                  </ListItem>
                )}
              </List>
            </>
          )}
          {helpDialog === "wallpaper" && (
            /* WAWebWallpaperDrawer */
            <>
              <DialogHeader>
                <DialogTitle>Set chat wallpaper</DialogTitle>
              </DialogHeader>
              <div role="radiogroup" aria-label="Wallpaper" className="grid grid-cols-5 gap-2">
                {["#efeae2", "#d9fdd3", "#cfe9ff", "#fde2e4", "#e8dcff", "#fff3c4", "#dff4ee", "#e9edef", "#0b141a", "#1f2c34"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={wallpaper === c}
                    aria-label={c}
                    onClick={() => setWallpaper(c)}
                    style={{ background: c }}
                    className="aspect-square cursor-pointer rounded-lg border aria-checked:ring-2 aria-checked:ring-primary aria-checked:ring-offset-2"
                  />
                ))}
              </div>
              <DialogFooter>
                <DialogClose asChild><Button>Done</Button></DialogClose>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
      {/* WAWebSelectContactsExceptModal */}
      <Dialog open={except !== null} onOpenChange={(o) => !o && setExcept(null)}>
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0 sm:max-w-[420px]">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>
              {except === "lastSeen"
                ? "Hide last seen from..."
                : except === "photo"
                  ? "Hide profile picture from..."
                  : except === "aboutVis"
                    ? "Hide About from..."
                    : except === "groups"
                      ? "Who can't add me to groups"
                      : "Hide status from..."}
            </DialogTitle>
          </DialogHeader>
          <ContactPicker
            key={except ?? ""}
            className="min-h-0 flex-1"
            searchPlaceholder="Search contacts"
            confirmLabel="Done"
            renderEmpty={() => <p className="p-8 text-center text-sm text-muted-foreground">No contacts found</p>}
            defaultSelected={except ? excluded[except] ?? [] : []}
            contacts={EXCEPT_CONTACTS.map((n, i) => ({
              id: String(i),
              name: n,
              avatar: (
                <Avatar size="md"><AvatarFallback color={getAvatarColor(n)}>{n.split(" ").map((w) => w[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
              ),
            }))}
            onConfirm={(ids) => {
              const k = except!
              setExcept(null)
              // Demo: excluding more than 4 contacts fails to save.
              if (ids.length > 4) return toast.error("Couldn't update privacy settings. Please try again.")
              setExcluded((x) => ({ ...x, [k]: ids }))
              toast(`${ids.length} contact${ids.length === 1 ? "" : "s"} excluded`)
            }}
          />
        </DialogContent>
      </Dialog>
      <ShortcutsDialog open={shortcuts} onOpenChange={setShortcuts} />
      <Toaster />
    </div>
  )
}

/** Profile field: read-only text with a pencil, switching to an underlined input. */
function EditableField({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) {
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(value)
  return (
    <div className="flex flex-col gap-3 px-7 py-4">
      <span className="text-sm text-wa-action-emphasized">{label}</span>
      {editing ? (
        <input
          autoFocus
          value={draft}
          maxLength={25 * 6}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            onChange(draft.trim() || value)
            setEditing(false)
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className="h-8 border-b-2 border-primary bg-transparent text-base outline-none"
        />
      ) : (
        <div className="flex h-8 items-center justify-between">
          <span className="text-base">{value}</span>
          <button
            type="button"
            aria-label={`Edit ${label}`}
            onClick={() => {
              setDraft(value)
              setEditing(true)
            }}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
          >
            <Pencil className="size-5" />
          </button>
        </div>
      )}
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  )
}
