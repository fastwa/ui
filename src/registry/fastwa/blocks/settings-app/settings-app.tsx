"use client"

import * as React from "react"
import {
  Bell,
  CircleHelp,
  Keyboard,
  KeyRound,
  Lock,
  LogOut,
  MessageSquareText,
  Pencil,
  Settings,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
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
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { Separator } from "@/registry/fastwa/ui/separator"
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

type Page = "root" | "profile" | "account" | "privacy" | "chats" | "notifications" | "help"

const PAGES: { id: Exclude<Page, "root" | "profile">; title: string; description: string; icon: React.ReactNode }[] = [
  { id: "account", title: "Account", description: "Security notifications, account info", icon: <KeyRound /> },
  { id: "privacy", title: "Privacy", description: "Blocked contacts, disappearing messages", icon: <Lock /> },
  { id: "chats", title: "Chats", description: "Theme, wallpaper, chat settings", icon: <MessageSquareText /> },
  { id: "notifications", title: "Notifications", description: "Message notifications", icon: <Bell /> },
  { id: "help", title: "Help", description: "Help center, contact us, privacy policy", icon: <CircleHelp /> },
]

/** Radio choice dialog used by "Last seen", "Theme", etc. */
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
            OK
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Toggle({
  title,
  description,
  checked,
  onCheckedChange,
}: {
  title: string
  description?: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
}) {
  return (
    <ListItem asChild>
      <label>
        <ListItemContent>
          <ListItemTitle>{title}</ListItemTitle>
          {description && <ListItemDescription>{description}</ListItemDescription>}
        </ListItemContent>
        <ListItemTrailing>
          <Switch checked={checked} onCheckedChange={onCheckedChange} />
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
  const [dialog, setDialog] = React.useState<null | "lastSeen" | "photo" | "about" | "disappearing" | "theme" | "logout">(null)
  const [shortcuts, setShortcuts] = React.useState(false)
  const [s, setS] = React.useState({
    name: "Você",
    about: "Disponível",
    lastSeen: "My contacts",
    photo: "Everyone",
    aboutVis: "Everyone",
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
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS((p) => ({ ...p, [k]: v }))

  const visible = PAGES.filter((p) => `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
  const title = page === "root" ? "Settings" : page === "profile" ? "Profile" : PAGES.find((p) => p.id === page)!.title

  return (
    <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
      <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
        {page === "root" ? (
          <div className="flex h-16 shrink-0 items-center px-5">
            <PanelTitle>Settings</PanelTitle>
          </div>
        ) : (
          <SidePanelHeader title={title} variant="back" onClose={() => setPage("root")} />
        )}

        <div key={page} className="min-h-0 flex-1 overflow-y-auto duration-200 animate-in fade-in-0 slide-in-from-left-4">
          {page === "root" && (
            <>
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
                {(!query || "keyboard shortcuts".includes(query.toLowerCase())) && (
                  <ListItem onClick={() => setShortcuts(true)}>
                    <ListItemIcon><Keyboard /></ListItemIcon>
                    <ListItemContent><ListItemTitle>Keyboard shortcuts</ListItemTitle></ListItemContent>
                  </ListItem>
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
                <button type="button" className="group/photo relative cursor-pointer rounded-full" onClick={() => toast("Photo picker would open here")}>
                  <Avatar size="xl"><AvatarFallback color="green">EU</AvatarFallback></Avatar>
                  <span className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-black/50 text-xs text-white uppercase opacity-0 transition-opacity group-hover/photo:opacity-100">
                    Change profile photo
                  </span>
                </button>
              </div>
              <EditableField label="Your name" value={s.name} onChange={(v) => set("name", v)} hint="This is not your username or PIN. This name will be visible to your contacts." />
              <EditableField label="About" value={s.about} onChange={(v) => set("about", v)} />
            </div>
          )}

          {page === "account" && (
            <List>
              <Toggle title="Security notifications" description="Get notified when a contact's security code changes." checked={s.securityNotifications} onCheckedChange={(v) => set("securityNotifications", v)} />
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
              <ListSection title="Who can see my personal info">
                <Choice title="Last seen and online" value={s.lastSeen} onClick={() => setDialog("lastSeen")} />
                <Choice title="Profile photo" value={s.photo} onClick={() => setDialog("photo")} />
                <Choice title="About" value={s.aboutVis} onClick={() => setDialog("about")} />
                <Toggle title="Read receipts" description="If turned off, you won't send or receive read receipts. Read receipts are always sent for group chats." checked={s.readReceipts} onCheckedChange={(v) => set("readReceipts", v)} />
              </ListSection>
              <Separator />
              <ListSection title="Disappearing messages">
                <Choice title="Default message timer" value={s.disappearing} onClick={() => setDialog("disappearing")} />
              </ListSection>
              <Separator />
              <ListItem onClick={() => toast("No blocked contacts")}>
                <ListItemContent>
                  <ListItemTitle>Blocked contacts</ListItemTitle>
                  <ListItemDescription>0</ListItemDescription>
                </ListItemContent>
                <ListItemTrailing chevron />
              </ListItem>
            </List>
          )}

          {page === "chats" && (
            <List>
              <ListSection title="Display">
                <Choice title="Theme" value={s.theme} onClick={() => setDialog("theme")} />
                <ListItem onClick={() => toast("Wallpaper picker would open here")}>
                  <ListItemContent><ListItemTitle>Wallpaper</ListItemTitle></ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
              </ListSection>
              <Separator />
              <ListSection title="Chat settings">
                <Toggle title="Spell check" description="Check spelling while typing" checked={s.spellCheck} onCheckedChange={(v) => set("spellCheck", v)} />
                <Toggle title="Enter is send" description="Enter key will send your message" checked={s.enterIsSend} onCheckedChange={(v) => set("enterIsSend", v)} />
              </ListSection>
            </List>
          )}

          {page === "notifications" && (
            <List>
              <ListSection title="Messages">
                <Toggle title="Message notifications" description="Show notifications for new messages" checked={s.messageNotifications} onCheckedChange={(v) => set("messageNotifications", v)} />
                <Toggle title="Show previews" checked={s.previews} onCheckedChange={(v) => set("previews", v)} />
                <Toggle title="Show reaction notifications" checked={s.reactions} onCheckedChange={(v) => set("reactions", v)} />
              </ListSection>
              <Separator />
              <ListSection title="Sounds">
                <Toggle title="Incoming sounds" description="Play sounds for incoming messages" checked={s.sounds} onCheckedChange={(v) => set("sounds", v)} />
              </ListSection>
            </List>
          )}

          {page === "help" && (
            <List>
              {["Help center", "Contact us", "Terms and Privacy Policy", "Licenses"].map((t) => (
                <ListItem key={t} onClick={() => toast(t)}>
                  <ListItemContent><ListItemTitle>{t}</ListItemTitle></ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
              ))}
            </List>
          )}
        </div>
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash text-center">
        <Settings className="size-16 text-muted-foreground" />
        <h2 className="text-[32px] leading-10 font-light">{title}</h2>
      </main>

      <ChoiceDialog open={dialog === "lastSeen"} onOpenChange={(o) => !o && setDialog(null)} title="Last seen" description="If you don't share your last seen, you won't be able to see other people's last seen." options={["Everyone", "My contacts", "Nobody"]} value={s.lastSeen} onChange={(v) => set("lastSeen", v)} />
      <ChoiceDialog open={dialog === "photo"} onOpenChange={(o) => !o && setDialog(null)} title="Profile photo" options={["Everyone", "My contacts", "Nobody"]} value={s.photo} onChange={(v) => set("photo", v)} />
      <ChoiceDialog open={dialog === "about"} onOpenChange={(o) => !o && setDialog(null)} title="About" options={["Everyone", "My contacts", "Nobody"]} value={s.aboutVis} onChange={(v) => set("aboutVis", v)} />
      <ChoiceDialog open={dialog === "disappearing"} onOpenChange={(o) => !o && setDialog(null)} title="Default message timer" description="Start new chats with disappearing messages set to your timer." options={["24 hours", "7 days", "90 days", "Off"]} value={s.disappearing} onChange={(v) => set("disappearing", v)} />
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
