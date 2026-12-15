"use client"

import * as React from "react"
import { Camera, Pencil, Clock, ChevronDown, Check, ChevronRight, Crown, LogOut, Megaphone, MoreVertical, Pin, Plus, Settings, Share2, ShieldCheck, ThumbsDown, Trash2, UserPlus, Users, UsersRound, ArrowLeft, Lock, CalendarDays, History } from "lucide-react"

import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"
import { Avatar, AvatarFallback, AvatarGroupIcon, getAvatarColor } from "@/registry/fastwa/ui/avatar"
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
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { GroupContextCard, SystemMessage } from "@/registry/fastwa/ui/system-message"
import { Input } from "@/registry/fastwa/ui/input"
import { cn } from "@/lib/utils"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrailing,
  ListSection,
} from "@/registry/fastwa/ui/list"
import { RadioGroup, VisibilityOption } from "@/registry/fastwa/ui/radio-group"
import { Separator } from "@/registry/fastwa/ui/separator"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

type Group = {
  id: string
  name: string
  members: number
  joined: boolean
  preview?: string
  time?: string
  /** Unjoined groups: open (Join), approval needed, or invite-only. */
  access?: "open" | "request" | "invite"
  /** Deleted after it was listed (WAWebSubgroupJoinModal error). */
  gone?: boolean
  requested?: boolean
  recent?: boolean
}
type Community = {
  id: string
  name: string
  initials: string
  color: "green" | "purple" | "orange" | "cobalt"
  description: string
  announcements: { preview: string; time: string; unread?: number }
  groups: Group[]
  /** Suspended by WhatsApp (WAWebSuspendedCommunityMsgBar). */
  suspended?: boolean
}

/** Community subgroup limit used by the demo (announcements included). */
const MAX_SUBGROUPS = 8
const ADDABLE_GROUPS = ["3rd Street Neighbors", "Bazaar", "Book Club", "Cyclists"]

const COMMUNITIES: Community[] = [
  {
    id: "c1",
    name: "Neighborhood Community",
    initials: "NC",
    color: "green",
    description: "Announcements, events and groups for residents.",
    announcements: { preview: "Farmers market on Saturday at 8am 🥕", time: "09:30", unread: 2 },
    groups: [
      { id: "g1", name: "Carpool", members: 48, joined: true, preview: "Anyone heading downtown?", time: "08:12" },
      { id: "g2", name: "Pets", members: 112, joined: true, preview: "📷 Photo", time: "Yesterday" },
      { id: "g3", name: "Community Gardens", members: 31, joined: false, access: "request", recent: true },
      { id: "g4", name: "Sports", members: 64, joined: false },
      { id: "g4b", name: "Council", members: 9, joined: false, access: "invite" },
      { id: "g4c", name: "Bazaar", members: 0, joined: false, access: "invite", gone: true },
    ],
  },
  {
    id: "c2",
    name: "Fastwa Devs",
    initials: "FD",
    color: "purple",
    description: "For everyone building with the kit.",
    announcements: { preview: "Registry updated: 63 items", time: "Yesterday" },
    groups: [
      { id: "g5", name: "Help", members: 220, joined: true, preview: "How do I install the theme?", time: "Yesterday" },
      { id: "g6", name: "Showcase", members: 96, joined: false },
    ],
  },
  {
    id: "c3",
    name: "Old Market",
    initials: "OM",
    color: "orange",
    description: "",
    announcements: { preview: "", time: "Mar" },
    groups: [],
    suspended: true,
  },
]

/** Group suggestions from members waiting for admin approval (WAWebCommunitySubgroupSuggestion). */
const SUGGESTIONS = [
  { id: "s1", name: "Thrift Swap", by: "Ana Ribeiro", description: "Swap and sell clothes with your neighbors." },
  { id: "s2", name: "Gardening", by: "Pedro Martins", description: "" },
  { id: "s3", name: "Sunday Run", by: "Carla Nunes", description: "We start at 7am from the square." },
]

function CommunityAvatar({ c, size = "md" }: { c: Community; size?: "md" | "lg" }) {
  return (
    <Avatar size={size} shape="square">
      <AvatarFallback color={c.color}>{c.initials}</AvatarFallback>
    </Avatar>
  )
}

function GroupAvatar({ size = "default" }: { size?: "default" | "md" }) {
  return (
    <Avatar size={size}>
      <AvatarFallback color="gray"><AvatarGroupIcon /></AvatarFallback>
    </Avatar>
  )
}

/**
 * Communities tab: community cards with the announcements group and
 * joined groups, plus the community home with "Groups you're in" and
 * "Groups you can join".
 */
/** WAWebNewCommunityInfoDrawer default description. */
const DEFAULT_DESCRIPTION =
  "Hi everyone! This community is for members to chat in topic-based groups and get important announcements."

export function CommunitiesApp() {
  const [communities, setCommunities] = React.useState(COMMUNITIES)
  const [activeId, setActiveId] = React.useState<string | null>("c1")
  const active = communities.find((c) => c.id === activeId)
  const [creating, setCreating] = React.useState(false)
  /** WAWebNewCommunityNux shows once before the first community form. */
  const [introSeen, setIntroSeen] = React.useState(false)
  /** WAWebCommunityPopupNux: shown the first time a member opens a community. */
  const [welcome, setWelcome] = React.useState<string | null>(null)
  const welcomed = React.useRef(new Set<string>(["c1"]))
  const openCommunity = (id: string) => {
    setActiveId(id)
    setView("home")
    if (!welcomed.current.has(id)) {
      welcomed.current.add(id)
      setWelcome(id)
    }
  }
  const [draft, setDraft] = React.useState({ name: "", description: DEFAULT_DESCRIPTION })
  const [dialog, setDialog] = React.useState<null | "settings" | "exit" | "delete" | "exitAnnouncements" | "report" | "suggest" | "selectAdmin" | "unavailable">(null)
  const [suggestion, setSuggestion] = React.useState({ name: "", description: "" })
  const [removing, setRemoving] = React.useState<string | null>(null)
  const [selfDemote, setSelfDemote] = React.useState(false)
  /** Demo switch that makes actions fail with the source error copy. */
  const [failing, setFailing] = React.useState(false)
  const [renaming, setRenaming] = React.useState<string | null>(null)
  const rename = (name: string) => {
    setCommunities((cs) => cs.map((c) => (c.id === activeId ? { ...c, name } : c)))
    // WAWebCommunitySubjectChangePopups: the announcement group keeps its old name on failure.
    if (failing)
      toast.error("Announcement group name wasn't updated", {
        description: "The community name was updated, but the announcement group wasn't. Click to try again.",
        action: { label: "Try again", onClick: () => toast("Announcement group renamed") },
      })
  }
  /** WAWebCagPhoneNumberPrivacyNux: first visit to Announcements as an admin. */
  const [phoneNux, setPhoneNux] = React.useState<null | "open" | "seen">(null)
  /** Main area: community home or its Announcements chat. */
  const [view, setView] = React.useState<"home" | "announcements" | "group">("home")
  const [groupId, setGroupId] = React.useState<string | null>(null)
  const openGroup = (id: string) => {
    setGroupId(id)
    setView("group")
    setInfoTab(null)
  }
  /** WAWebCommunityTabbedInfoDrawer tab, when open. */
  const [infoTab, setInfoTab] = React.useState<null | "community" | "announcements">(null)
  const openAnnouncements = (id: string) => {
    setActiveId(id)
    setView("announcements")
    setInfoTab(null)
    if (id === "c1" && phoneNux === null) setPhoneNux("open")
  }
  /** WAWebCommunitySubgroupSuggestionsDrawer */
  const [pendingOpen, setPendingOpen] = React.useState(false)
  const [suggestions, setSuggestions] = React.useState(SUGGESTIONS)
  const [rejectAll, setRejectAll] = React.useState(false)
  const [full, setFull] = React.useState<null | { kind: "limit" } | { kind: "partial"; names: string[] }>(null)
  const approve = (ids: string[]) => {
    const c = communities.find((x) => x.id === activeId)
    if (!c) return
    const room = MAX_SUBGROUPS - (c.groups.length + 1)
    if (room <= 0) return setFull({ kind: "limit" })
    const picked = suggestions.filter((x) => ids.includes(x.id))
    const ok = picked.slice(0, room)
    const rest = picked.slice(room)
    setCommunities((cs) =>
      cs.map((x) => (x.id === c.id ? { ...x, groups: [...x.groups, ...ok.map((g) => ({ id: g.id, name: g.name, members: 1, joined: false, access: "open" as const, recent: true }))] } : x))
    )
    setSuggestions((ss) => ss.filter((x) => !ok.some((o) => o.id === x.id)))
    if (rest.length) setFull({ kind: "partial", names: rest.map((r) => r.name) })
  }
  /** Add groups flow: picker -> WAWebCommunityAddGroupConfirmationPopup. */
  const [adding, setAdding] = React.useState<null | "pick" | "confirm">(null)
  const [picked, setPicked] = React.useState<string[]>([])
  const [groupQuery, setGroupQuery] = React.useState("")
  const [perms, setPerms] = React.useState({ members: "admins", groups: "all" })
  type Role = "owner" | "admin" | "member"
  const [members, setMembers] = React.useState<{ name: string; role: Role }[]>([
    { name: "Me", role: "owner" },
    { name: "Ana Ribeiro", role: "admin" },
    { name: "Pedro Martins", role: "member" },
    { name: "Carla Nunes", role: "member" },
  ])
  const [roleChange, setRoleChange] = React.useState<null | { name: string; to: "admin" | "member" }>(null)
  const [ownerOpen, setOwnerOpen] = React.useState(false)
  const [newOwner, setNewOwner] = React.useState("")

  const create = () => {
    const name = draft.name.trim()
    if (!name) return
    const id = `c${Date.now()}`
    const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase()
    setCommunities((cs) => [
      { id, name, initials, color: "cobalt", description: draft.description, announcements: { preview: "Welcome to the community!", time: "Now" }, groups: [] },
      ...cs,
    ])
    setActiveId(id)
    setCreating(false)
    setDraft({ name: "", description: DEFAULT_DESCRIPTION })
  }

  const join = (cid: string, gid: string) => {
    setCommunities((cs) =>
      cs.map((c) =>
        c.id !== cid ? c : { ...c, groups: c.groups.map((g) => (g.id === gid ? { ...g, joined: true, members: g.members + 1 } : g)) }
      )
    )
    toast("You joined the group")
  }
  /** WAWebGroupMembershipFormJoinStep: questions + member tag before a join request. */
  const [joinForm, setJoinForm] = React.useState<null | { cid: string; gid: string; name: string; answer: string; tag: string }>(null)
  const [discardJoin, setDiscardJoin] = React.useState(false)
  const request = (cid: string, gid: string) => {
    setCommunities((cs) =>
      cs.map((c) => (c.id !== cid ? c : { ...c, groups: c.groups.map((g) => (g.id === gid ? { ...g, requested: true } : g)) }))
    )
    toast("Request sent to community admins")
  }

  return (
    <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
      <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
        {pendingOpen && active ? (
          <>
            {/* WAWebCommunitySubgroupSuggestionsDrawer */}
            <SidePanelHeader title="Pending groups" variant="back" onClose={() => setPendingOpen(false)} />
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              <p className="px-6 pt-2 pb-3 text-sm text-muted-foreground">
                Group suggestions from members need admin approval. Change in{" "}
                <button type="button" onClick={() => setDialog("settings")} className="cursor-pointer text-wa-link hover:underline">community settings</button>
              </p>
              <List>
                {suggestions.map((g) => (
                  <ListItem key={g.id} interactive={false} className="items-start py-3">
                    <GroupAvatar />
                    <ListItemContent>
                      <ListItemTitle>{g.name}</ListItemTitle>
                      <ListItemDescription>Suggested by {g.by}</ListItemDescription>
                      {g.description && <ListItemDescription className="pt-1 text-foreground">{g.description}</ListItemDescription>}
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="tonal" onClick={() => approve([g.id])}>Approve</Button>
                        <Button size="sm" variant="outline" onClick={() => setSuggestions((ss) => ss.filter((x) => x.id !== g.id))}>Reject</Button>
                        <Button size="sm" variant="borderless" onClick={() => toast(`Message ${g.by}`)}>Message {g.by.split(" ")[0]}</Button>
                      </div>
                    </ListItemContent>
                  </ListItem>
                ))}
                {suggestions.length === 0 && <p className="px-6 py-8 text-center text-sm text-muted-foreground">No pending groups</p>}
              </List>
            </div>
            {suggestions.length > 0 && (
              <div className="flex shrink-0 justify-end gap-2 border-t px-6 py-3">
                <Button variant="outline" onClick={() => setRejectAll(true)}>Reject all</Button>
                <Button onClick={() => approve(suggestions.map((g) => g.id))}>Approve all</Button>
              </div>
            )}
          </>
        ) : creating ? (
          <>
            {/* WAWebNewCommunityInfoDrawer */}
            <SidePanelHeader title="New community" variant="back" onClose={() => setCreating(false)} />
            {!introSeen ? (
              /* WAWebNewCommunityNux */
              <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-8 pb-6 text-center duration-200 animate-in fade-in-0">
                <CommunityIllustration className="mt-10 h-[120px]" />
                <h2 className="mt-4 text-xl">Create a new community</h2>
                <p className="mx-auto mt-4 max-w-[20em] text-sm text-muted-foreground">
                  Bring together a neighborhood, school or more. Create topic-based groups for members and easily send them admin announcements.
                </p>
                <p className="mx-auto mt-4 max-w-[20em] text-xs text-muted-foreground">
                  Our <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">privacy policy</a> includes details about Communities.
                </p>
                <Button className="mt-10" onClick={() => setIntroSeen(true)}>Get started</Button>
              </div>
            ) : (
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 pt-4 pb-6 duration-200 animate-in fade-in-0 slide-in-from-left-4">
              <button
                type="button"
                onClick={() => toast("Photo picker would open here")}
                className="mx-auto flex size-[120px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[28%] bg-wa-highlight text-xs text-muted-foreground uppercase hover:bg-wa-pressed"
              >
                <Camera className="size-7" />
                Add icon
              </button>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-muted-foreground">Community name</span>
                <Input value={draft.name} maxLength={100} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-muted-foreground">Community description</span>
                <textarea
                  rows={4}
                  value={draft.description}
                  placeholder="What's this community for? It's helpful to add rules for your members."
                  onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                  className="w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
                />
              </label>
              <button type="button" onClick={() => toast("Example communities would open here")} className="self-start cursor-pointer text-sm text-wa-link hover:underline">
                See examples of different communities.
              </button>
              <Button className="self-end" size="icon-lg" aria-label="Create community" disabled={!draft.name.trim()} onClick={create}>
                <Check />
              </Button>
            </div>
            )}
          </>
        ) : (
        <>
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <PanelTitle>Communities</PanelTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu"><MoreVertical /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuCheckboxItem checked={failing} onCheckedChange={(v) => setFailing(!!v)}>Simulate network errors</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-4">
          <List>
            <ListItem onClick={() => setCreating(true)} className="py-3">
              <span className="relative">
                <Avatar size="md" shape="square">
                  <AvatarFallback color="gray"><UsersRound className="size-6" /></AvatarFallback>
                </Avatar>
                <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                  <Plus className="size-3 stroke-[3]" />
                </span>
              </span>
              <ListItemContent><ListItemTitle>New community</ListItemTitle></ListItemContent>
            </ListItem>
          </List>
          {communities.length === 0 && (
            /* WAWebEmptyCommunityTabNux */
            <div className="flex flex-col items-center px-8 py-8 text-center">
              <CommunityIllustration className="h-[152px]" />
              <h2 className="mt-8 text-xl">Stay connected with a community</h2>
              <p className="mx-auto mt-4 max-w-[20em] text-sm text-muted-foreground">
                Communities bring members together in topic-based groups and make it easy to get admin announcements. Any community you&apos;re
                added to will appear here.
              </p>
              <Button className="mt-8" onClick={() => setCreating(true)}>Start your community</Button>
            </div>
          )}
          {communities.map((c) => (
            <React.Fragment key={c.id}>
              <Separator className="my-2 h-2 bg-wa-wash" />
              <List>
                <ListItem onClick={() => openCommunity(c.id)} className={c.id === activeId ? "bg-wa-highlight" : undefined}>
                  <CommunityAvatar c={c} />
                  <ListItemContent><ListItemTitle className="text-[17px] font-medium">{c.name}</ListItemTitle></ListItemContent>
                </ListItem>
                {c.suspended ? (
                  <ListItem onClick={() => openCommunity(c.id)}>
                    <ListItemContent>
                      {/* WAWebCommunitySuspendedMessagePreview */}
                      <ListItemDescription className="italic">This community is no longer available</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                ) : (
                <>
                <ListItem
                  onClick={() => openAnnouncements(c.id)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    setActiveId(c.id)
                    setDialog("exitAnnouncements")
                  }}
                >
                  <Avatar shape="square" className="ml-1.5">
                    <AvatarFallback color={c.color}><Megaphone className="size-5" /></AvatarFallback>
                  </Avatar>
                  <ListItemContent>
                    <ListItemTitle className="flex items-center justify-between gap-2">
                      Announcements
                      <span className={c.announcements.unread ? "text-xs text-primary" : "text-xs text-muted-foreground"}>{c.announcements.time}</span>
                    </ListItemTitle>
                    <ListItemDescription className="flex items-center justify-between gap-2">
                      <span className="truncate">{c.announcements.preview}</span>
                      {c.announcements.unread && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                          {c.announcements.unread}
                        </span>
                      )}
                    </ListItemDescription>
                  </ListItemContent>
                </ListItem>
                {c.groups.filter((g) => g.joined).map((g) => (
                  <ListItem key={g.id} onClick={() => toast(`Open ${g.name}`)}>
                    <span className="ml-1.5"><GroupAvatar /></span>
                    <ListItemContent>
                      <ListItemTitle className="flex items-center justify-between gap-2">
                        {g.name}
                        <span className="text-xs text-muted-foreground">{g.time}</span>
                      </ListItemTitle>
                      <ListItemDescription>{g.preview}</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                ))}
                <ListItem onClick={() => openCommunity(c.id)} className="text-muted-foreground">
                  <ChevronRight className="ml-3 size-5" />
                  <ListItemContent><ListItemTitle className="text-muted-foreground">View all</ListItemTitle></ListItemContent>
                </ListItem>
                </>
                )}
              </List>
            </React.Fragment>
          ))}
        </div>
        </>
        )}
      </aside>

      <main className="relative flex min-w-0 flex-1 overflow-hidden bg-wa-wash">
        {active && view === "group" && groupId ? (
          (() => {
            const g = active.groups.find((x) => x.id === groupId)
            if (!g) return null
            const general = active.groups.findIndex((x) => x.id === g.id) === 0
            return (
              <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
                  <Button variant="ghost" size="icon" aria-label="Back" onClick={() => setView("announcements")}><ArrowLeft /></Button>
                  <Avatar><AvatarFallback color={getAvatarColor(g.name)}><AvatarGroupIcon /></AvatarFallback></Avatar>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-base">{g.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{active.name}</span>
                  </span>
                  {/* WAWebSubgroupSwitcherButton */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="Subgroup switcher"><ChevronDown /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {active.groups.map((x) => (
                        <DropdownMenuItem key={x.id} onSelect={() => openGroup(x.id)}>{x.name}</DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </header>
                <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-y-auto px-[6%] py-4">
                  {general ? (
                    <>
                      {/* WAWebMessageCommunityGeneralChatWelcome */}
                      <GroupContextCard
                        title="You were added to this group when you joined the community."
                        note="All community members can use this chat to talk with each other. Any new community members will automatically be added here."
                        actions={<Button variant="outline" onClick={() => setView("home")}>Explore the community</Button>}
                      />
                      {/* WAWebMessageCommunityGeneralChatAutoAddDisabledNotification */}
                      <SystemMessage>New community members will no longer be automatically added.</SystemMessage>
                    </>
                  ) : active.id === "c1" ? (
                    <>
                      {/* WAWebMessageCommunityLinkGroupTitle / WAWebMessageCommunityLinkGroup */}
                      <GroupContextCard
                        title="You added this group to a community"
                        note={
                          <>
                            Members in this group are now community members.{" "}
                            {g.access === "invite"
                              ? "Only people in the community who have been invited can see and join this group."
                              : g.access === "request"
                                ? "Anyone in the community can request to join this group."
                                : "Anyone in the community can join this group."}
                          </>
                        }
                        actions={<Button variant="outline" onClick={() => setView("home")}>Explore the community</Button>}
                      />
                      {/* WAWebMessageCommunityEmptySubgroupWelcome */}
                      <SystemMessage>{g.name}: It was added to the community.</SystemMessage>
                    </>
                  ) : (
                    /* WAWebMessageCommunitySubgroupWelcomeTitle / WAWebMessageCommunitySubgroupWelcome */
                    <GroupContextCard
                      title="You joined a group via invite in a community"
                      note="As a member, you can join groups in the community and get admin announcements. Your profile is visible to admins."
                      actions={<Button variant="outline" onClick={() => setView("home")}>Explore the community</Button>}
                    />
                  )}
                  {g.preview && (
                    <div className="max-w-[65%] self-start rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm shadow-wa-bubble">
                      {g.preview}
                      <span className="ml-2 text-[11px] text-muted-foreground">{g.time}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })()
        ) : active && view === "announcements" ? (
          <>
            <div className="flex min-w-0 flex-1 flex-col">
              <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
                {/* WAWebCommunitySpeakerIcon on the announcements avatar */}
                <Avatar shape="square"><AvatarFallback color={active.color}><Megaphone className="size-5" /></AvatarFallback></Avatar>
                <button type="button" onClick={() => setInfoTab("announcements")} className="flex min-w-0 flex-1 cursor-pointer flex-col text-left">
                  <span className="truncate text-base">Announcements</span>
                  <span className="truncate text-xs text-muted-foreground">{active.name}</span>
                </button>
                {/* WAWebCommunitySubgroupSwitcher */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Switch group"><ChevronDown /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="min-w-56">
                    <DropdownMenuItem onSelect={() => openCommunity(active.id)}><UsersRound /> View community</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => setInfoTab(null)}><Megaphone /> Announcements</DropdownMenuItem>
                    {active.groups.filter((g) => g.joined).map((g) => (
                      <DropdownMenuItem key={g.id} onSelect={() => openGroup(g.id)}><Users /> {g.name}</DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => { setPicked([]); setAdding("pick") }}><Plus /> Add group</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </header>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-y-auto px-[6%] py-4">
                {active.suspended ? (
                  /* WAWebMessageCommunityCard */
                  <GroupContextCard className="mb-2" title="This community no longer exists" />
                ) : active.id === "c1" ? (
                  /* WAWebMessageCommunityWelcomeAdminTitle / WAWebMessageCommunityWelcomeAdmin */
                  <GroupContextCard
                    className="mb-2"
                    avatar={<Avatar shape="square"><AvatarFallback color={active.color}><Megaphone className="size-7" /></AvatarFallback></Avatar>}
                    title="Welcome to your community!"
                    note="Send important admin updates to all your members at once."
                    actions={<Button variant="outline" onClick={() => openCommunity(active.id)}>Manage community</Button>}
                  />
                ) : (
                  /* WAWebMessageCommunityWelcomeMember / WAWebMessageCommunityWelcomeSubgroup */
                  <GroupContextCard
                    className="mb-2"
                    title={active.id === "c2" ? "You joined this community." : "You were added because one of your groups was added to this community."}
                    note="Admins will send all members important community announcements here."
                    actions={<Button variant="outline" onClick={() => setInfoTab("community")}>See community info</Button>}
                  />
                )}
                <div className="max-w-[65%] self-start rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm shadow-wa-bubble">
                  {active.announcements.preview}
                  <span className="ml-2 text-[11px] text-muted-foreground">{active.announcements.time}</span>
                </div>
              </div>
              {active.id === "c1" ? (
                <div className="flex shrink-0 items-center gap-2 bg-background px-4 py-2.5">
                  <input placeholder="Type an announcement" className="h-10 flex-1 rounded-full bg-wa-wash px-4 text-sm outline-none" />
                </div>
              ) : (
                /* WAWebCommunityAnnouncementsMsgBar */
                <div className="flex shrink-0 flex-col items-center gap-2 bg-background px-4 py-3 text-center text-sm text-muted-foreground">
                  <span>
                    Only{" "}
                    <button type="button" onClick={() => setInfoTab("community")} className="cursor-pointer text-wa-action-emphasized hover:underline">community admins</button>{" "}
                    can send messages
                  </span>
                  <Button variant="tonal" size="sm" onClick={() => toast("Choose an admin to message")}>Message community admin</Button>
                </div>
              )}
            </div>
            {infoTab && (
              /* WAWebCommunityTabbedInfoDrawer */
              <aside className="flex w-[clamp(280px,40%,380px)] shrink-0 flex-col border-l bg-background duration-200 animate-in slide-in-from-right-4">
                <SidePanelHeader title={infoTab === "community" ? "Community info" : "Announcements"} onClose={() => setInfoTab(null)} />
                <div role="tablist" className="flex border-b px-4">
                  {(["community", "announcements"] as const).map((t) => (
                    <button
                      key={t}
                      role="tab"
                      type="button"
                      aria-selected={infoTab === t}
                      onClick={() => setInfoTab(t)}
                      className="-mb-px cursor-pointer border-b-2 border-transparent px-4 py-3 text-sm text-muted-foreground aria-selected:border-primary aria-selected:text-foreground"
                    >
                      {t === "community" ? "Community" : "Announcements"}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col items-center gap-2 px-6 py-6 text-center">
                  <Avatar size="xl" shape="square" className="size-24 text-3xl">
                    <AvatarFallback color={active.color}>{infoTab === "community" ? active.initials : <Megaphone className="size-10" />}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl">{infoTab === "community" ? active.name : "Announcements"}</h3>
                  <p className="text-sm text-muted-foreground">
                    {infoTab === "community" ? `Community · ${active.groups.length + 1} groups` : `Group · ${members.length} members`}
                  </p>
                  {infoTab === "community" && active.description && <p className="pt-2 text-sm">{active.description}</p>}
                  {infoTab === "announcements" && (
                    /* WAWebGroupInfoIntegritySection */
                    <Button
                      variant="destructive-tonal"
                      className="mt-4"
                      onClick={() => toast("Thank you for reporting", { description: "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone." })}
                    >
                      <ThumbsDown /> Report announcements
                    </Button>
                  )}
                </div>
              </aside>
            )}
          </>
        ) : active?.suspended ? (
          <div key={active.id} className="flex min-w-0 flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <Avatar size="xl" shape="square" className="size-[120px] text-4xl opacity-60">
              <AvatarFallback color={active.color}>{active.initials}</AvatarFallback>
            </Avatar>
            <h2 className="text-2xl">{active.name}</h2>
            {/* WAWebSuspendedCommunityMsgBar */}
            <div className="flex w-full max-w-[480px] flex-col items-center gap-3 rounded-2xl bg-background px-6 py-5">
              <p className="text-sm text-muted-foreground">
                This community is suspended. A community admin has requested a review.{" "}
                <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">See details</a>
              </p>
              <div className="flex gap-2">
                <Button variant="destructive-tonal" size="sm" onClick={() => setDialog("exit")}>Exit community</Button>
                <Button variant="outline" size="sm" onClick={() => setDialog("delete")}>Deactivate community</Button>
              </div>
            </div>
          </div>
        ) : (
        <div className="min-w-0 flex-1 overflow-y-auto">
        {active ? (
          <div key={active.id} className="mx-auto flex max-w-[560px] flex-col gap-2 px-6 py-8 duration-200 animate-in fade-in-0">
            {/* WAWebCommunityHomeTopCard */}
            <div className="flex flex-col items-center rounded-2xl bg-background px-6 pt-8 pb-5 text-center">
              <Avatar size="xl" shape="square" className="size-[120px] text-4xl">
                <AvatarFallback color={active.color}>{active.initials}</AvatarFallback>
              </Avatar>
              <h2 className="mt-3 mb-1.5 flex items-center gap-1 text-2xl break-words">
                {active.name}
                {active.id === "c1" && (
                  <Button variant="ghost" size="icon" aria-label="Edit community name" onClick={() => setRenaming(active.name)}><Pencil /></Button>
                )}
              </h2>
              <p className="text-sm text-muted-foreground">Community · {active.groups.length + 1} {active.groups.length === 0 ? "group" : "groups"}</p>
              <ActionTileGroup className="mt-5">
                <ActionTile icon={<UserPlus />} label="Add members" onClick={() => toast("Add members flow would open here")} />
                <ActionTile
                  icon={<Plus />}
                  label="Add groups"
                  onClick={() => {
                    setPicked([])
                    setAdding("pick")
                  }}
                />
                <ActionTile icon={<Share2 />} label="Invite" onClick={() => toast("Invite link copied")} />
              </ActionTileGroup>
            </div>
            {/* WAWebCommunityHomeDescriptionSection */}
            <div className="rounded-2xl bg-background px-6 py-4 text-sm">
              {active.description || (
                <span className="text-muted-foreground">What&apos;s this community for? It&apos;s helpful to add rules for your members.</span>
              )}
            </div>
            {/* WAWebCommunityHomeJoinedSubgroups */}
            <div className="rounded-2xl bg-background py-2">
              <List>
                {active.id === "c1" && suggestions.length > 0 && (
                  <ListItem onClick={() => setPendingOpen(true)}>
                    <Avatar><AvatarFallback color="gray"><Clock className="size-5" /></AvatarFallback></Avatar>
                    <ListItemContent>
                      <ListItemTitle>Pending groups</ListItemTitle>
                      <ListItemDescription>{suggestions.length} group suggestions need admin approval</ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                )}
                <ListSection title="Groups you're in">
                  <ListItem onClick={() => openAnnouncements(active.id)}>
                    <Avatar shape="square"><AvatarFallback color={active.color}><Megaphone /></AvatarFallback></Avatar>
                    <ListItemContent>
                      <ListItemTitle>Announcements</ListItemTitle>
                      <ListItemDescription>{active.announcements.preview}</ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                  {active.groups.filter((g) => g.joined).map((g) => (
                    <ListItem key={g.id} onClick={() => toast(`Open ${g.name}`)}>
                      <GroupAvatar />
                      <ListItemContent>
                        <ListItemTitle>{g.name}</ListItemTitle>
                        <ListItemDescription>{g.members} members</ListItemDescription>
                      </ListItemContent>
                      <ListItemTrailing chevron />
                    </ListItem>
                  ))}
                </ListSection>
              </List>
            </div>
            {/* WAWebCommunityHomeUnjoinedSubgroups */}
            {active.groups.some((g) => !g.joined) && (
              <div className="rounded-2xl bg-background py-2">
                <List>
                  <ListSection title="Groups you can join">
                    {active.groups.filter((g) => !g.joined).map((g) => (
                      <ListItem key={g.id} interactive={false} className="min-h-[65px]">
                        <GroupAvatar />
                        <ListItemContent>
                          <ListItemTitle className="flex items-center gap-1">
                            {g.name}
                            {g.recent && <Pin className="size-3.5 text-muted-foreground" aria-label="Recently added" />}
                          </ListItemTitle>
                          <ListItemDescription>
                            {g.recent ? "Recently added" : `${g.members} members`}
                          </ListItemDescription>
                        </ListItemContent>
                        <ListItemTrailing>
                          {g.access === "invite" ? (
                            g.gone ? (
                              <Button size="sm" variant="tonal" onClick={() => setDialog("unavailable")}>Join</Button>
                            ) : (
                              <Button size="sm" variant="ghost" onClick={() => setDialog("selectAdmin")}>Invite required</Button>
                            )
                          ) : g.access === "request" ? (
                            g.requested ? (
                              <span className="text-sm text-muted-foreground">Request sent</span>
                            ) : (
                              <Button size="sm" variant="tonal" onClick={() => setJoinForm({ cid: active.id, gid: g.id, name: g.name, answer: "", tag: "" })}>Request to join</Button>
                            )
                          ) : (
                            <Button size="sm" variant="tonal" onClick={() => join(active.id, g.id)}>Join</Button>
                          )}
                        </ListItemTrailing>
                      </ListItem>
                    ))}
                  </ListSection>
                </List>
              </div>
            )}
            {/* WAWebCommunityInfoMembersSection */}
            <div className="rounded-2xl bg-background py-2">
              <List>
                <ListSection title={`${members.length} members`}>
                  {members.map((m) => (
                    <ListItem key={m.name} interactive={false}>
                      <Avatar><AvatarFallback color={m.role === "owner" ? "green" : "gray"}>{m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</AvatarFallback></Avatar>
                      <ListItemContent>
                        <ListItemTitle>{m.role === "owner" ? "You" : m.name}</ListItemTitle>
                        {m.role !== "member" && (
                          <ListItemDescription className="flex items-center gap-1">
                            {m.role === "owner" ? <Crown className="size-3.5" /> : <ShieldCheck className="size-3.5" />}
                            {m.role === "owner" ? "Community owner" : "Community admin"}
                          </ListItemDescription>
                        )}
                      </ListItemContent>
                      {m.role === "owner" && (
                        <ListItemTrailing>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" aria-label={`Options for ${m.name}`}><MoreVertical /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onSelect={() => setSelfDemote(true)}>Dismiss as community admin</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </ListItemTrailing>
                      )}
                      {m.role !== "owner" && (
                        <ListItemTrailing>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" aria-label={`Options for ${m.name}`}><MoreVertical /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {m.role === "member" ? (
                                <DropdownMenuItem onSelect={() => setRoleChange({ name: m.name, to: "admin" })}>Make community admin</DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem onSelect={() => setRoleChange({ name: m.name, to: "member" })}>Dismiss as community admin</DropdownMenuItem>
                              )}
                              <DropdownMenuItem variant="destructive" onSelect={() => setRemoving(m.name)}>Remove from community</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </ListItemTrailing>
                      )}
                    </ListItem>
                  ))}
                </ListSection>
              </List>
            </div>
            {/* WAWebEventsInChatDrawer */}
            <div className="rounded-2xl bg-background py-2">
              <List>
                <ListSection title="Community events">
                  <ListItem onClick={() => openAnnouncements(active.id)}>
                    <CalendarDays className="mx-2 size-6 text-muted-foreground" />
                    <ListItemContent>
                      <ListItemTitle>Events in announcements</ListItemTitle>
                      {/* WAWebEventsDrawerEventCell */}
                      <ListItemDescription>Garden work day · Sat, 09:00 · Not responded</ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                  <ListItem onClick={() => toast("Past and canceled events")}>
                    <History className="mx-2 size-6 text-muted-foreground" />
                    <ListItemContent><ListItemTitle>Past and canceled events</ListItemTitle></ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                </ListSection>
              </List>
              <Button variant="borderless" className="ml-4" onClick={() => toast("See all community events")}>See all community events</Button>
            </div>
            {active.id !== "c1" && (
              /* WAWebNewSubgroupSuggestionDrawer entry for members */
              <div className="rounded-2xl bg-background py-2">
                <List>
                  <ListItem onClick={() => { setSuggestion({ name: "", description: "" }); setDialog("suggest") }}>
                    <Plus className="mx-2 size-6 text-muted-foreground" />
                    <ListItemContent><ListItemTitle>Suggest group</ListItemTitle></ListItemContent>
                  </ListItem>
                </List>
              </div>
            )}
            {/* WAWebCommunityHomeActionsSection */}
            <div className="rounded-2xl bg-background py-2">
              <List>
                <ListItem onClick={() => setDialog("settings")}>
                  <Settings className="mx-2 size-6 text-muted-foreground" />
                  <ListItemContent><ListItemTitle>Community settings</ListItemTitle></ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
                <ListItem
                  onClick={() => {
                    setNewOwner("")
                    setOwnerOpen(true)
                  }}
                >
                  <Crown className="mx-2 size-6 text-muted-foreground" />
                  <ListItemContent><ListItemTitle>Assign new owner</ListItemTitle></ListItemContent>
                </ListItem>
                <ListItem onClick={() => setDialog("exit")} className="text-destructive">
                  <LogOut className="mx-2 size-6" />
                  <ListItemContent><ListItemTitle className="text-destructive">Exit community</ListItemTitle></ListItemContent>
                </ListItem>
                <ListItem onClick={() => setDialog("report")} className="text-destructive">
                  <ThumbsDown className="mx-2 size-6" />
                  <ListItemContent><ListItemTitle className="text-destructive">Report community</ListItemTitle></ListItemContent>
                </ListItem>
                <ListItem onClick={() => setDialog("delete")} className="text-destructive">
                  <Trash2 className="mx-2 size-6" />
                  <ListItemContent><ListItemTitle className="text-destructive">Delete community</ListItemTitle></ListItemContent>
                </ListItem>
              </List>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <UsersRound className="size-16 text-muted-foreground" />
            <h2 className="text-[32px] leading-10 font-light">Create communities</h2>
            {/* WAWebMidDrawerEmptyState */}
            <p className="max-w-[420px] text-sm text-muted-foreground">Bring members together in topic-based groups and easily send them admin announcements.</p>
            <p className="mt-8 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="size-3" /> Your personal messages in communities are end-to-end encrypted
            </p>
          </div>
        )}
        </div>
        )}
      </main>
      {/* WAWebReportSpamPopup (community) */}
      <Dialog open={dialog === "report"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Report this community to WhatsApp?</DialogTitle>
            <DialogDescription>No one in this community will be notified.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setDialog(null)
                toast("Thank you for reporting", { description: "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone." })
              }}
            >
              Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebSubgroupJoinModal */}
      <Dialog open={dialog === "selectAdmin" || dialog === "unavailable"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[400px]">
          {dialog === "unavailable" ? (
            <>
              <DialogHeader>
                <DialogTitle>Join group</DialogTitle>
                <DialogDescription>You can&apos;t join this group. This group is no longer available.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button>OK</Button></DialogClose>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Select a group admin</DialogTitle>
                <DialogDescription>This group is invite-only. Message an admin to ask for an invite.</DialogDescription>
              </DialogHeader>
              <List>
                {members.filter((m) => m.role !== "member").map((m) => (
                  <ListItem
                    key={m.name}
                    onClick={() => {
                      setDialog(null)
                      toast(`Opening chat with ${m.name}`)
                    }}
                  >
                    <Avatar><AvatarFallback color={getAvatarColor(m.name)}>{m.name[0]}</AvatarFallback></Avatar>
                    <ListItemContent><ListItemTitle>{m.name}</ListItemTitle></ListItemContent>
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </DialogContent>
      </Dialog>
      {/* WAWebNewSubgroupSuggestionDrawer */}
      <Dialog open={dialog === "suggest"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Suggest group</DialogTitle>
          </DialogHeader>
          <Input aria-label="What's this group's name?" placeholder="What's this group's name?" maxLength={100} value={suggestion.name} onChange={(e) => setSuggestion({ ...suggestion, name: e.target.value })} />
          <Input aria-label="Group description (optional)" placeholder="Group description (optional)" value={suggestion.description} onChange={(e) => setSuggestion({ ...suggestion, description: e.target.value })} />
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!suggestion.name.trim()}
              onClick={() => {
                setDialog(null)
                toast("Group suggestion sent to community admins")
              }}
            >
              Create group suggestion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* WAWebCommunitySettingsDrawer */}
      <Dialog open={dialog === "settings"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle>Community settings</DialogTitle>
            <DialogDescription>Community permissions</DialogDescription>
          </DialogHeader>
          <div className="-mx-4 flex flex-col gap-2">
            <p className="px-4 text-sm font-medium text-muted-foreground">Who can add new members</p>
            <RadioGroup value={perms.members} onValueChange={(v) => setPerms((p) => ({ ...p, members: v }))} className="gap-0">
              <VisibilityOption value="all" title="All community members" description="All community members can directly add other members." />
              <VisibilityOption value="admins" title="Only admins" description="Only group and community admins can add new members." />
            </RadioGroup>
            <p className="px-4 pt-2 text-sm font-medium text-muted-foreground">Who can add new groups</p>
            <RadioGroup value={perms.groups} onValueChange={(v) => setPerms((p) => ({ ...p, groups: v }))} className="gap-0">
              <VisibilityOption value="all" title="All community members" description="All community members can add new groups directly." />
              <VisibilityOption value="admins" title="Only community admins" description="Only community admins can add new groups directly." />
            </RadioGroup>
            <p className="px-4 text-xs text-muted-foreground">
              Members can always suggest groups for admin approval. Community admins can remove any group.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* WAWebCommunityPromoteDemotePopups */}
      <Dialog open={roleChange !== null} onOpenChange={(o) => !o && setRoleChange(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>{roleChange?.to === "admin" ? "Make community admin?" : "Dismiss as community admin?"}</DialogTitle>
            <DialogDescription>
              {roleChange?.to === "admin"
                ? "Community admins can send announcements, manage groups, edit community information, and use other admin tools."
                : "They won't be able to send announcements, manage the community, or use other admin tools."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              variant={roleChange?.to === "admin" ? "filled" : "destructive"}
              onClick={() => {
                if (roleChange) setMembers((ms) => ms.map((m) => (m.name === roleChange.name ? { ...m, role: roleChange.to } : m)))
                setRoleChange(null)
              }}
            >
              {roleChange?.to === "admin" ? "Make admin" : "Dismiss"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign new owner (WAWebCommunityTransferOwnershipFlow) */}
      <Dialog open={ownerOpen} onOpenChange={setOwnerOpen}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Assign new owner</DialogTitle>
            <DialogDescription>The new owner will be able to manage the community. You&apos;ll stay as a community admin.</DialogDescription>
          </DialogHeader>
          <RadioGroup value={newOwner} onValueChange={setNewOwner} className="-mx-4 gap-0">
            {members.filter((m) => m.role !== "owner").map((m) => (
              <VisibilityOption key={m.name} value={m.name} title={m.name} description={m.role === "admin" ? "Community admin" : undefined} />
            ))}
          </RadioGroup>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!newOwner}
              onClick={() => {
                setMembers((ms) => ms.map((m) => (m.name === newOwner ? { ...m, role: "owner" } : m.role === "owner" ? { ...m, role: "admin" } : m)))
                setOwnerOpen(false)
                toast(`${newOwner} is now the community owner`)
              }}
            >
              Assign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebLeaveCommunityModalV2 */}
      <Dialog open={dialog === "exit"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>{active ? `Exit community: “${active.name}”?` : "Exit community?"}</DialogTitle>
            <DialogDescription>
              You&apos;ll also leave all groups in this community. Only admins are notified when you leave a community.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setDialog(null)
                // WAWebCommunityLeaveErrorModals
                if (failing) return void toast.error("Couldn't leave this community. Please try again later.")
                setCommunities((cs) => cs.filter((c) => c.id !== activeId))
                setActiveId(null)
                toast("You exited the community")
              }}
            >
              Exit community
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebRemoveFromCommunityConfirmationPopup */}
      <Dialog open={removing !== null} onOpenChange={(o) => !o && setRemoving(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Remove {removing} from community and groups?</DialogTitle>
            <DialogDescription>
              By removing {removing} from &ldquo;{active?.name}&rdquo;, they&apos;ll leave and lose access to all groups they belong to in
              this community, including those they created.{" "}
              <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">Learn more</a>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setRemoving(null)
                if (failing) return void toast.error("Failed to remove member from community")
                setMembers((ms) => ms.filter((m) => m.name !== removing))
              }}
            >
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebDeleteCommunityAndSubgroupsPopup */}
      <Dialog open={dialog === "delete"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>
              {(active ? active.groups.length + 1 : 1) === 1 ? "Delete community with 1 group?" : `Delete community with ${active ? active.groups.length + 1 : 1} groups?`}
            </DialogTitle>
            <DialogDescription>Messages will be removed from all devices.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setDialog(null)
                if (failing) return void toast.error("Couldn't delete community. Please try again.")
                setCommunities((cs) => cs.filter((c) => c.id !== activeId))
                setActiveId(null)
                toast("Community deleted")
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebLeaveCommunityAnnouncementGroupPopup */}
      <Dialog open={dialog === "exitAnnouncements"} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle className="sr-only">Exit announcements</DialogTitle>
            <DialogDescription className="text-base text-foreground">
              To exit this group, you&apos;ll need to exit the community. You can always archive it instead.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">OK</Button></DialogClose>
            <Button
              onClick={() => {
                setDialog(null)
                toast("Chat archived")
              }}
            >
              Archive instead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebCommunityAdminSelfDemotePopup (owner case) */}
      <Dialog open={selfDemote} onOpenChange={setSelfDemote}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Dismiss yourself as community admin?</DialogTitle>
            <DialogDescription>As the owner, you&apos;ll need to assign a new owner to dismiss yourself as an admin.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                setSelfDemote(false)
                setNewOwner("")
                setOwnerOpen(true)
              }}
            >
              Assign new owner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add existing groups: picker, limit (WAWebCommunitySubgroupsLimitReachedPopup), confirm */}
      <Dialog open={adding === "pick"} onOpenChange={(o) => !o && setAdding(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Add existing groups</DialogTitle>
            <DialogDescription>
              {active && active.groups.length + 1 + picked.length >= MAX_SUBGROUPS
                ? `Limit of ${MAX_SUBGROUPS} groups reached.`
                : "Choose groups you're an admin of."}
            </DialogDescription>
          </DialogHeader>
          {/* WAWebGroupsModal search */}
          <SearchInput aria-label="Search groups" placeholder="Search groups" value={groupQuery} onChange={(e) => setGroupQuery(e.target.value)} />
          <div className="-mx-2 flex flex-col">
            {!ADDABLE_GROUPS.some((g) => !active?.groups.some((x) => x.name === g) && g.toLowerCase().includes(groupQuery.toLowerCase())) && (
              <p className="py-6 text-center text-sm text-muted-foreground">No groups found</p>
            )}
            {ADDABLE_GROUPS.filter((g) => !active?.groups.some((x) => x.name === g) && g.toLowerCase().includes(groupQuery.toLowerCase())).map((g) => {
              const on = picked.includes(g)
              const full = !!active && active.groups.length + 1 + picked.length >= MAX_SUBGROUPS
              return (
                <label key={g} className={cn("flex h-14 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-wa-highlight", !on && full && "pointer-events-none opacity-50")}>
                  <Checkbox checked={on} disabled={!on && full} onCheckedChange={(v) => setPicked((p) => (v ? [...p, g] : p.filter((x) => x !== g)))} />
                  <Avatar size="sm"><AvatarFallback color="cobalt"><AvatarGroupIcon /></AvatarFallback></Avatar>
                  <span className="text-base">{g}</span>
                </label>
              )
            })}
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button disabled={picked.length === 0} onClick={() => setAdding("confirm")}>Next</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={adding === "confirm"} onOpenChange={(o) => !o && setAdding(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>{picked.length === 1 ? "Add 1 group to community?" : `Add ${picked.length} groups to community?`}</DialogTitle>
            <DialogDescription>
              {picked.length === 1
                ? "If the group is approved by an admin, the people in this group will be added to the community as members."
                : "If the groups are approved by an admin, the people in these groups will be added to the community as members."}{" "}
              They can join or request to join other groups in the community.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              onClick={() => {
                setCommunities((cs) =>
                  cs.map((c) =>
                    c.id === activeId
                      ? { ...c, groups: [...c.groups, ...picked.map((name, i) => ({ id: `added-${Date.now()}-${i}`, name, members: 12, joined: true, preview: "You added this group", time: "Now" }))] }
                      : c
                  )
                )
                setAdding(null)
              }}
            >
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={renaming !== null} onOpenChange={(o) => !o && setRenaming(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Community name</DialogTitle>
          </DialogHeader>
          <Input value={renaming ?? ""} maxLength={100} onChange={(e) => setRenaming(e.target.value)} />
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button
              disabled={!renaming?.trim()}
              onClick={() => {
                rename(renaming!.trim())
                setRenaming(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebCommunitySubgroupSuggestionsDrawer reject-all confirmation */}
      <Dialog open={rejectAll} onOpenChange={setRejectAll}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Reject all group suggestions?</DialogTitle>
            <DialogDescription>The suggestions won&apos;t be added to the community.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button variant="destructive" onClick={() => { setSuggestions([]); setRejectAll(false) }}>Reject all</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebCommunitySubgroupSuggestionsModals: WAWebCommunitySubgroupSuggestionsModalsSubgroupSuggestionsApproveLimit ("Community is full") and WAWebCommunityLinkingFailedModal (partial add) */}
      <Dialog open={full !== null} onOpenChange={(o) => !o && setFull(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Community is full</DialogTitle>
            <DialogDescription>
              {full?.kind === "partial"
                ? `${full.names.join(", ")} couldn't be added because the community is full.`
                : "You cannot add more groups because this community is full. To add more, you must remove groups."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            {full?.kind === "limit" ? (
              <>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button onClick={() => { setFull(null); setPendingOpen(false); openCommunity(activeId!) }}>Manage groups</Button>
              </>
            ) : (
              <DialogClose asChild><Button>OK</Button></DialogClose>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebCagPhoneNumberPrivacyNux (admin variant) in the WAWebPhoneNumberPrivacyNux shell */}
      <Dialog open={phoneNux === "open"} onOpenChange={(o) => !o && setPhoneNux("seen")}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Your phone number is visible in this chat</DialogTitle>
            <DialogDescription>
              As a community admin, your phone number is visible to members unless you have a username.{" "}
              <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">Learn more</a>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button>OK</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebCommunityPopupNux */}
      <Dialog open={welcome !== null} onOpenChange={(o) => !o && setWelcome(null)}>
        <DialogContent className="text-center sm:max-w-[400px]">
          <CommunityIllustration className="mx-auto mt-6 h-[120px]" />
          <DialogHeader className="items-center text-center">
            <DialogTitle>Welcome to a community</DialogTitle>
            <DialogDescription className="max-w-[20em]">
              As a member, you can see and join groups in this community and stay updated with admin announcements.
            </DialogDescription>
          </DialogHeader>
          <p className="text-xs text-muted-foreground">
            Your profile is visible to community admins. Our{" "}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-wa-link hover:underline">Privacy Policy</a> includes details about Communities.
          </p>
          <DialogFooter className="mt-6 sm:justify-center">
            <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
            <DialogClose asChild><Button>View community</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebGroupMembershipFormJoinStep */}
      <Dialog
        open={joinForm !== null}
        onOpenChange={(o) => {
          if (o) return
          if (joinForm && (joinForm.answer || joinForm.tag)) setDiscardJoin(true)
          else setJoinForm(null)
        }}
      >
        <DialogContent className="sm:max-w-[440px]">
          {joinForm && (() => {
            const badTag = /[<>{}\[\]\\]/.test(joinForm.tag)
            return (
              <>
                <DialogHeader>
                  <DialogTitle>Membership questions</DialogTitle>
                  <DialogDescription>Your answers are only visible to group admins. Admins won&apos;t see your request until you submit.</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium">Questions from admins (required)</span>
                  <span className="text-sm text-muted-foreground">Answer this question</span>
                  <p className="text-[15px]">How long have you lived in the neighborhood?</p>
                  <Input aria-label="Write an answer" placeholder="Write an answer" value={joinForm.answer} onChange={(e) => setJoinForm({ ...joinForm, answer: e.target.value })} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium">Member tag (required)</span>
                  <span className="text-sm text-muted-foreground">Your member tag will appear under your name and is visible to everyone in the group.</span>
                  <Input
                    aria-label="Add your member tag"
                    placeholder="Add your member tag"
                    maxLength={30}
                    aria-invalid={badTag || undefined}
                    value={joinForm.tag}
                    onChange={(e) => setJoinForm({ ...joinForm, tag: e.target.value })}
                  />
                  {badTag && <span className="text-[13px] text-destructive">Tag includes an unsupported character.</span>}
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => (joinForm.answer || joinForm.tag ? setDiscardJoin(true) : setJoinForm(null))}>Cancel request</Button>
                  <Button
                    disabled={!joinForm.answer.trim() || !joinForm.tag.trim() || badTag}
                    onClick={() => {
                      request(joinForm.cid, joinForm.gid)
                      setJoinForm(null)
                    }}
                  >
                    Submit
                  </Button>
                </DialogFooter>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>
      <Dialog open={discardJoin} onOpenChange={setDiscardJoin}>
        <DialogContent className="sm:max-w-[380px]">
          <DialogHeader>
            <DialogTitle>Discard your answers?</DialogTitle>
            <DialogDescription>Your changes won&apos;t be saved.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Keep editing</Button></DialogClose>
            <Button variant="destructive" onClick={() => { setDiscardJoin(false); setJoinForm(null) }}>Discard</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  )
}

/** Community NUX artwork: a rounded community tile with its groups (stand-in for the captured raster). */
function CommunityIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[4/3]", className)} aria-hidden>
      <div className="absolute inset-[12%_22%] flex items-center justify-center rounded-[28%] bg-wa-accent-deemphasized text-wa-accent-emphasized">
        <UsersRound className="size-1/2" />
      </div>
      <div className="absolute top-[4%] left-[6%] flex size-[30%] items-center justify-center rounded-full bg-wa-avatar-purple text-wa-avatar-purple-foreground">
        <Users className="size-1/2" />
      </div>
      <div className="absolute right-[6%] bottom-[4%] flex size-[30%] items-center justify-center rounded-full bg-wa-avatar-orange text-wa-avatar-orange-foreground">
        <Megaphone className="size-1/2" />
      </div>
    </div>
  )
}
