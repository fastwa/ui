"use client"

import * as React from "react"
import { CalendarClock, CheckSquare, Copy, ExternalLink, PhoneOff, GripVertical, Grid3x3, Link2, MinusCircle, MoreVertical, Phone, PhoneCall, Plus, RefreshCw, Send, Trash2, Users, Video, VideoOff, X } from "lucide-react"

import { Avatar, AvatarFallback, AvatarSplit, getAvatarColor } from "@/registry/fastwa/ui/avatar"
import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"
import { AlertBanner, AlertBannerContent, AlertBannerDescription, AlertBannerTitle } from "@/registry/fastwa/ui/alert-banner"
import { Button } from "@/registry/fastwa/ui/button"
import {
  CallActionItem,
  CallGrid,
  CallInfo,
  OngoingCallItem,
  CallHeader,
  CallsEmptyState,
  CallsEmptyTile,
  Dialpad,
  CallLinkCard,
  CallLinkItem,
  CallLogItem,
  CallScreen,
  DefaultCallControls,
  IncomingCall,
  ParticipantTile,
  type CallDirection,
  type CallType,
} from "@/registry/fastwa/ui/call"
import { SelectionAction, SelectionToolbar } from "@/registry/fastwa/ui/chat-extras"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { Input } from "@/registry/fastwa/ui/input"
import { RadioGroup, VisibilityOption } from "@/registry/fastwa/ui/radio-group"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { SidePanel, SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"
import { TooltipProvider } from "@/registry/fastwa/ui/tooltip"

type LogEntry = {
  id: string
  name: string
  direction: CallDirection
  type: CallType
  time: string
  count?: number
  group?: boolean
  silenced?: boolean
}

const log: LogEntry[] = [
  { id: "1", name: "Marina Costa", direction: "incoming", type: "video", time: "10:12" },
  { id: "2", name: "Lucas Almeida", direction: "missed", type: "voice", time: "09:40", count: 2 },
  { id: "3", name: "Equipe Produto", direction: "outgoing", type: "video", time: "Yesterday", group: true },
  { id: "4", name: "Rafael Souza", direction: "outgoing", type: "voice", time: "Tuesday" },
  { id: "5", name: "Beatriz Lima", direction: "missed", type: "video", time: "Monday" },
  { id: "6", name: "+55 11 90000-1234", direction: "missed", type: "voice", time: "Sunday", silenced: true },
]

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("")
}

const GROUP_MEMBERS = ["Ana", "Pedro", "Carla"]

/** Call log photo (WAWebCallLogEntryChatImage): contact photo, or the split group-call photo. */
function ContactAvatar({ name, group, size = "md" }: { name: string; group?: boolean; size?: "md" | "lg" | "xl" }) {
  if (group && size === "md")
    return (
      <AvatarSplit size={49} aria-label={name}>
        {GROUP_MEMBERS.map((m) => (
          <Avatar key={m}><AvatarFallback color={getAvatarColor(m)} className="text-xs">{m[0]}</AvatarFallback></Avatar>
        ))}
      </AvatarSplit>
    )
  return (
    <Avatar size={size}>
      <AvatarFallback color={getAvatarColor(name)}>{group ? <Users /> : initials(name)}</AvatarFallback>
    </Avatar>
  )
}

function useTimer(running: boolean) {
  const [s, setS] = React.useState(0)
  React.useEffect(() => {
    if (!running) return
    const id = setInterval(() => setS((x) => x + 1), 1000)
    return () => {
      clearInterval(id)
      setS(0)
    }
  }, [running])
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export function CallsApp() {
  const [active, setActive] = React.useState<LogEntry | null>(null)
  const [entries, setEntries] = React.useState(log)
  const [newCall, setNewCall] = React.useState(false)
  /** null = not selecting (WAWebVoipCallsTabSelectCallsBar). */
  const [selected, setSelected] = React.useState<Set<string> | null>(null)
  const [confirm, setConfirm] = React.useState<null | "clear" | "delete">(null)
  const [linkOpen, setLinkOpen] = React.useState(false)
  const [approval, setApproval] = React.useState(false)
  const [dialer, setDialer] = React.useState<string | null>(null)
  /** Selected call log entry shown in the Call info panel. */
  const [info, setInfo] = React.useState<LogEntry | null>(null)
  const [notificationsOff, setNotificationsOff] = React.useState(true)
  const [permissionsOff, setPermissionsOff] = React.useState(true)
  const [promo, setPromo] = React.useState(true)
  const [schedule, setSchedule] = React.useState<null | { name: string; date: string; time: string; type: CallType }>(null)
  const [scheduled, setScheduled] = React.useState<{ name: string; when: string; type: CallType }[]>([])
  const [favorites, setFavorites] = React.useState(["Marina Costa", "Rafael Souza", "Equipe Produto"])
  /** Draft order while "Edit favorites" is open (WAWebVoipCallsTabDrawerFavorites). */
  const [favDraft, setFavDraft] = React.useState<string[] | null>(null)
  const [discardOpen, setDiscardOpen] = React.useState(false)
  const dragFrom = React.useRef<number | null>(null)
  const favList = React.useRef<HTMLDivElement>(null)
  /** Pointer-driven reorder (works with mouse, pen and touch). */
  const onHandleMove = (e: React.PointerEvent) => {
    const from = dragFrom.current
    if (from == null || !favDraft || !favList.current) return
    const rows = [...favList.current.querySelectorAll<HTMLElement>("[data-fav-row]")]
    let to = rows.findIndex((r) => {
      const b = r.getBoundingClientRect()
      return e.clientY < b.top + b.height / 2
    })
    if (to === -1) to = rows.length - 1
    if (to === from) return
    const next = [...favDraft]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    dragFrom.current = to
    setFavDraft(next)
  }
  const openDialer = () => setDialer("")
  const openSchedule = () => setSchedule({ name: "", date: new Date().toISOString().slice(0, 10), time: "15:00", type: "video" })
  const [incoming, setIncoming] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [cameraOff, setCameraOff] = React.useState(false)
  const [sharing, setSharing] = React.useState(false)
  /**
   * Connection state: WAWebVoipOutgoingLoadingPreview ("Calling…"), then the
   * WAWebCallTimer, which shows "Reconnecting..." while the network recovers.
   */
  const [phase, setPhase] = React.useState<"calling" | "connected" | "reconnecting">("calling")
  /** WAWebVoipPopoutOpeningPlaceholder: the call moved to its own window. */
  const [poppedOut, setPoppedOut] = React.useState(false)
  /** Ongoing group call in Família: on another device ("elsewhere") or joined here. */
  const [ongoing, setOngoing] = React.useState<null | "elsewhere" | "here">("elsewhere")
  /** WAWebVoipCameraAutoOffModal / WAWebVoipCameraPermissionDeniedGuide demo triggers. */
  const [cameraNotice, setCameraNotice] = React.useState<null | "auto-off" | "unavailable">(null)
  /** WAWebVoipScreenShareUpdateAppModal, shown before the first share. */
  const [shareNotice, setShareNotice] = React.useState<null | "open" | "seen">(null)
  const elapsed = useTimer(!!active && phase !== "calling")
  React.useEffect(() => {
    if (!active || phase === "connected") return
    const id = setTimeout(() => setPhase("connected"), phase === "calling" ? 2500 : 2000)
    return () => clearTimeout(id)
  }, [active, phase])

  const toggle = (id: string) =>
    setSelected((cur) => {
      if (!cur) return cur
      const next = new Set(cur)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const start = (entry: LogEntry) => {
    setActive(entry)
    setPhase("calling")
    setPoppedOut(false)
    setMuted(false)
    setCameraOff(entry.type === "voice")
  }

  return (
    <TooltipProvider>
      <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
        <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
          {favDraft ? (
            <SidePanel side="left" className="border-r-0">
              <SidePanelHeader
                title="Edit favorites"
                variant="back"
                onClose={() => (favDraft.join() === favorites.join() ? setFavDraft(null) : setDiscardOpen(true))}
              />
              <div ref={favList} className="min-h-0 flex-1 overflow-y-auto" role="list" aria-label="Favorites">
                <button
                  type="button"
                  onClick={() => {
                    const pick = log.find((e) => !favDraft.includes(e.name) && !e.name.startsWith("+"))
                    if (pick) setFavDraft([...favDraft, pick.name])
                    else toast("Everyone is already a favorite")
                  }}
                  className="mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl p-3 text-left text-wa-action-emphasized hover:bg-wa-highlight"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground"><Plus className="size-6" /></span>
                  Add to Favorites
                </button>
                {favDraft.map((name, i) => (
                  <div
                    key={name}
                    role="listitem"
                    data-fav-row
                    className="mx-3 flex h-[72px] items-center gap-3 rounded-xl px-3 hover:bg-wa-highlight"
                  >
                    <button
                      type="button"
                      aria-label={`Remove ${name} from Favorites`}
                      onClick={() => setFavDraft(favDraft.filter((n) => n !== name))}
                      className="cursor-pointer text-destructive"
                    >
                      <MinusCircle className="size-5" />
                    </button>
                    <ContactAvatar name={name} group={name.startsWith("Equipe")} />
                    <span className="min-w-0 flex-1 truncate text-base">{name}</span>
                    <button
                      type="button"
                      aria-label={`Reorder ${name}`}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId)
                        dragFrom.current = i
                      }}
                      onPointerMove={onHandleMove}
                      onPointerUp={() => (dragFrom.current = null)}
                      onPointerCancel={() => (dragFrom.current = null)}
                      onKeyDown={(e) => {
                        const to = e.key === "ArrowUp" ? i - 1 : e.key === "ArrowDown" ? i + 1 : -1
                        if (to < 0 || to >= favDraft.length) return
                        e.preventDefault()
                        const next = [...favDraft]
                        ;[next[i], next[to]] = [next[to], next[i]]
                        setFavDraft(next)
                      }}
                      className="flex size-8 cursor-grab touch-none items-center justify-center rounded-full text-muted-foreground hover:bg-wa-pressed active:cursor-grabbing"
                    >
                      <GripVertical className="size-5" />
                    </button>
                  </div>
                ))}
                {favDraft.length === 0 && (
                  <p className="px-6 py-8 text-center text-sm text-muted-foreground">
                    Add as many people or groups as you want. Only you can see who&apos;s included on your lists.
                  </p>
                )}
              </div>
              <div className="flex justify-end p-4">
                <Button
                  onClick={() => {
                    setFavorites(favDraft)
                    setFavDraft(null)
                  }}
                >
                  Done
                </Button>
              </div>
            </SidePanel>
          ) : newCall ? (
            <SidePanel side="left" className="border-r-0">
              <SidePanelHeader title="New call" variant="back" onClose={() => setNewCall(false)} />
              <div className="px-4 pb-2">
                <SearchInput placeholder="Search name or number" />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <CallActionItem icon={<Link2 />} title="New call link" description="Invite anyone to a call, even if they don't have the app" onClick={() => setLinkOpen(true)} />
                <CallActionItem icon={<Grid3x3 />} title="Call a number" onClick={openDialer} />
                <CallActionItem icon={<CalendarClock />} title="Schedule call" onClick={openSchedule} />
                <h3 className="px-6 pt-4 pb-1 text-sm text-muted-foreground">Contacts</h3>
                {entries.filter((e) => !e.group && !e.name.startsWith("+")).map((e) => (
                  <CallLogItem
                    key={e.id}
                    avatar={<ContactAvatar name={e.name} />}
                    name={e.name}
                    direction="outgoing"
                    type="voice"
                    time=""
                    description="Available"
                    onCall={() => {
                      setNewCall(false)
                      start({ ...e, type: "voice" })
                    }}
                  />
                ))}
              </div>
            </SidePanel>
          ) : (
            <>
              <div className="flex h-16 shrink-0 items-center gap-1 px-5">
                <PanelTitle>Calls</PanelTitle>
                <Button variant="ghost" size="icon" aria-label="New call" onClick={() => setNewCall(true)}>
                  <PhoneCall />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Menu"><MoreVertical /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => setIncoming(true)}><PhoneCall /> Simulate incoming call</DropdownMenuItem>
                    <DropdownMenuItem disabled={!active || phase !== "connected"} onSelect={() => setPhase("reconnecting")}>
                      <RefreshCw /> Simulate reconnecting
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={!active || active.type !== "video" || cameraOff}
                      onSelect={() => {
                        setCameraOff(true)
                        setCameraNotice("auto-off")
                      }}
                    >
                      <VideoOff /> Simulate poor connection
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled={!active || poppedOut} onSelect={() => setPoppedOut(true)}>
                      <ExternalLink /> Open call in new window
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setSelected(new Set())}><CheckSquare /> Select calls</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onSelect={() => setConfirm("clear")}><Trash2 /> Clear call log</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="px-4 pb-3">
                <SearchInput placeholder="Search name or number" />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                {notificationsOff && (
                  /* WAWebVoipCallsTabNotificationsOffBanner */
                  <AlertBanner variant="warning" className="mx-3 my-2 w-auto shrink-0">
                    <AlertBannerContent>
                      <AlertBannerTitle className="text-sm">Call notifications are off.</AlertBannerTitle>
                    </AlertBannerContent>
                    <Button size="sm" variant="borderless" onClick={() => setNotificationsOff(false)}>Turn on</Button>
                  </AlertBanner>
                )}
                {!notificationsOff && permissionsOff && (
                  /* WAWebVoipCallsTabPermissionsOffBanner */
                  <AlertBanner variant="warning" className="mx-3 my-2 w-auto shrink-0">
                    <AlertBannerContent>
                      <AlertBannerTitle className="text-sm">Camera and mic permissions are off</AlertBannerTitle>
                      <AlertBannerDescription className="text-xs">You won&apos;t be able to place a call without them.</AlertBannerDescription>
                    </AlertBannerContent>
                    <Button size="sm" variant="borderless" onClick={() => setPermissionsOff(false)}>Turn on</Button>
                  </AlertBanner>
                )}
                {!notificationsOff && !permissionsOff && promo && (
                  /* WAWebVoipCallsTabAwarenessPromo */
                  <AlertBanner variant="accent" className="mx-3 my-2 w-auto shrink-0" onDismiss={() => setPromo(false)}>
                    <Link2 />
                    <AlertBannerContent>
                      <AlertBannerTitle className="text-sm">New: Call anyone with call links</AlertBannerTitle>
                      <button type="button" onClick={() => setLinkOpen(true)} className="self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
                        Create call link
                      </button>
                    </AlertBannerContent>
                  </AlertBanner>
                )}
                <div className="flex items-center justify-between px-6 pt-2 pb-1">
                  <h3 className="text-sm text-muted-foreground">Favorites</h3>
                  <button type="button" onClick={() => setFavDraft(favorites)} className="cursor-pointer text-sm text-wa-action-emphasized hover:underline">
                    Edit
                  </button>
                </div>
                <CallLinkItem onClick={() => setLinkOpen(true)} />
                {favorites.map((name) => (
                  <CallLogItem
                    key={name}
                    avatar={<ContactAvatar name={name} group={name.startsWith("Equipe")} />}
                    name={name}
                    direction="outgoing"
                    time=""
                    description="Favorite"
                    onCall={() => start({ id: `fav-${name}`, name, direction: "outgoing", type: "voice", time: "", group: name.startsWith("Equipe") })}
                  />
                ))}
                {scheduled.length > 0 && (
                  <>
                    <h3 className="px-6 pt-4 pb-1 text-sm text-muted-foreground">Upcoming</h3>
                    {scheduled.map((c, i) => (
                      <CallLogItem
                        key={i}
                        avatar={
                          <span className="flex size-12 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
                            <CalendarClock className="size-6" />
                          </span>
                        }
                        name={c.name}
                        direction="outgoing"
                        type={c.type}
                        time=""
                        description={c.when}
                      />
                    ))}
                  </>
                )}
                {ongoing && (
                  <>
                    <h3 className="px-6 pt-4 pb-1 text-sm text-muted-foreground">Ongoing</h3>
                    <OngoingCallItem
                      avatar={<ContactAvatar name="Família" group />}
                      name="Família"
                      participants={["Pai", "Mãe"].map((n) => <ContactAvatar key={n} name={n} />)}
                      state={active?.id === "ongoing" ? "return" : ongoing === "elsewhere" ? "join-here" : "join"}
                      onAction={() => {
                        if (active?.id === "ongoing") return setPoppedOut(false)
                        setOngoing("here")
                        start({ id: "ongoing", name: "Família", direction: "incoming", type: "voice", time: "", group: true })
                      }}
                    />
                  </>
                )}
                <h3 className="px-6 pt-4 pb-1 text-sm text-muted-foreground">Recent</h3>
                <div role="list">
                  {entries.map((e) => (
                    <ContextMenu key={e.id}>
                      <ContextMenuTrigger asChild>
                        <CallLogItem
                          avatar={
                            selected ? (
                              <span className="flex items-center gap-3">
                                <Checkbox
                                  shape="circle"
                                  aria-label={`Select ${e.name}`}
                                  checked={selected.has(e.id)}
                                  onClick={(ev) => ev.stopPropagation()}
                                  onCheckedChange={() => toggle(e.id)}
                                />
                                <ContactAvatar name={e.name} group={e.group} />
                              </span>
                            ) : (
                              <ContactAvatar name={e.name} group={e.group} />
                            )
                          }
                          name={e.name}
                          direction={e.direction}
                          type={e.type}
                          time={e.time}
                          count={e.count}
                          silenced={e.silenced}
                          onClick={() => (selected ? toggle(e.id) : setInfo(e))}
                          onCall={selected ? undefined : () => start(e)}
                          className="cursor-pointer"
                        />
                      </ContextMenuTrigger>
                      <ContextMenuContent>
                        <ContextMenuItem onSelect={() => start({ ...e, type: "voice" })}><Phone /> Voice call</ContextMenuItem>
                        <ContextMenuItem onSelect={() => start({ ...e, type: "video" })}><Video /> Video call</ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem variant="destructive" onSelect={() => setEntries((xs) => xs.filter((x) => x.id !== e.id))}>
                          <Trash2 /> Delete call log
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  ))}
                  {entries.length === 0 && <p className="p-8 text-center text-sm text-muted-foreground">No recent calls</p>}
                </div>
              </div>
              {selected && (
                <SelectionToolbar count={selected.size} onCancel={() => setSelected(null)}>
                  <SelectionAction label="Delete" disabled={selected.size === 0} onClick={() => setConfirm("delete")}>
                    <Trash2 />
                  </SelectionAction>
                </SelectionToolbar>
              )}
            </>
          )}
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          {active && poppedOut ? (
            <div className="dark flex min-h-0 flex-1 flex-col items-center justify-center gap-6 bg-[#0b141a] text-white">
              <Spinner size={32} className="text-white/70" />
              <p className="text-base text-white/80">Opening in another window…</p>
              <Button variant="destructive" onClick={() => setActive(null)}>
                <PhoneOff /> End call
              </Button>
            </div>
          ) : active ? (
            <CallScreen>
              <CallHeader
                title={active.name}
                status={
                  phase === "calling" && active.id === "link"
                    ? /* WAWebVoipCallLinkLoadingPreview */ "Connecting..."
                    : phase === "calling"
                    ? `Calling… · ${active.type === "video" ? "Video call" : "Voice call"}`
                    : phase === "reconnecting"
                      ? "Reconnecting..."
                      : cameraOff && active.type === "voice"
                        ? elapsed
                        : `${elapsed} · Video call`
                }
              />
              <CallGrid className="pb-0">
                {active.group ? (
                  <>
                    <ParticipantTile name="Ana" speaking avatar={<ContactAvatar name="Ana" size="lg" />} />
                    <ParticipantTile name="Pedro" muted avatar={<ContactAvatar name="Pedro" size="lg" />} />
                    <ParticipantTile name="Carla" status="Ringing…" avatar={<ContactAvatar name="Carla" size="lg" />} />
                    <ParticipantTile name="You" muted={muted} self avatar={<ContactAvatar name="Você" size="lg" />} />
                  </>
                ) : (
                  <ParticipantTile
                    name={active.name}
                    status={phase === "calling" ? "Calling…" : phase === "reconnecting" ? "Reconnecting..." : undefined}
                    speaking={phase === "connected" && !muted}
                    avatar={<ContactAvatar name={active.name} size="xl" />}
                  />
                )}
              </CallGrid>
              <DefaultCallControls
                muted={muted}
                cameraOff={cameraOff}
                sharing={sharing}
                onToggleMute={() => setMuted((m) => !m)}
                onToggleCamera={() => (cameraOff && active.id.startsWith("dial-") ? setCameraNotice("unavailable") : setCameraOff((c) => !c))}
                onToggleShare={() => {
                  if (!sharing && shareNotice === null) setShareNotice("open")
                  else setSharing((s) => !s)
                }}
                onAddParticipant={() => {}}
                onMore={() => {}}
                onEnd={() => {
                  if (active.id === "ongoing") setOngoing(null)
                  setActive(null)
                }}
              />
            </CallScreen>
          ) : info ? (
            <div key={info.id} className="flex min-h-0 flex-1 flex-col bg-background duration-200 animate-in fade-in-0">
              <div className="flex h-16 shrink-0 items-center gap-3 border-b px-6">
                <h2 className="flex-1 text-base">Call info</h2>
                <Button variant="ghost" size="icon" aria-label="Close call info" onClick={() => setInfo(null)}><X /></Button>
              </div>
              <div className="mx-auto w-full max-w-[520px] overflow-y-auto px-6 py-6">
                <CallInfo
                  dataUsage={info.direction === "missed" ? undefined : info.type === "video" ? "4.8 MB" : "1.2 MB"}
                  direction={info.direction}
                  type={info.type}
                  time={info.time}
                  header={
                    <div className="flex flex-col items-center gap-3 pb-2">
                      <ContactAvatar name={info.name} group={info.group} size="lg" />
                      <span className="text-xl">{info.name}</span>
                      <ActionTileGroup>
                        <ActionTile icon={<Phone />} label="Voice" onClick={() => start({ ...info, type: "voice" })} />
                        <ActionTile icon={<Video />} label="Video" onClick={() => start({ ...info, type: "video" })} />
                      </ActionTileGroup>
                    </div>
                  }
                  participants={
                    info.group
                      ? [
                          { id: "ana", name: "Ana", state: "caller" as const, avatar: <ContactAvatar name="Ana" />, onCall: (t) => start({ ...info, id: "p-ana", name: "Ana", group: false, type: t }) },
                          { id: "pedro", name: "Pedro", state: "joined" as const, avatar: <ContactAvatar name="Pedro" />, onCall: (t) => start({ ...info, id: "p-pedro", name: "Pedro", group: false, type: t }) },
                          { id: "carla", name: "Carla", state: "missed" as const, avatar: <ContactAvatar name="Carla" />, onCall: (t) => start({ ...info, id: "p-carla", name: "Carla", group: false, type: t }) },
                        ]
                      : undefined
                  }
                >
                  {info.count && info.count > 1 && (
                    <p className="mt-2 pl-8 text-sm text-muted-foreground">{info.count} calls</p>
                  )}
                </CallInfo>
              </div>
            </div>
          ) : (
            <CallsEmptyState
              illustration={
                <span className="flex size-24 items-center justify-center rounded-full bg-wa-highlight text-muted-foreground">
                  <Phone className="size-10" />
                </span>
              }
            >
              <CallsEmptyTile icon={<Phone />} onClick={() => setNewCall(true)}>Start call</CallsEmptyTile>
              <CallsEmptyTile icon={<Link2 />} onClick={() => setLinkOpen(true)}>New call link</CallsEmptyTile>
              <CallsEmptyTile icon={<Grid3x3 />} onClick={openDialer}>Call a number</CallsEmptyTile>
              <CallsEmptyTile icon={<CalendarClock />} onClick={openSchedule}>Schedule call</CallsEmptyTile>
            </CallsEmptyState>
          )}
        </main>

        {incoming && (
          <div className="absolute top-4 right-4 z-20">
            <IncomingCall
              avatar={<ContactAvatar name="Marina Costa" />}
              name="Marina Costa"
              type="video"
              onDecline={() => setIncoming(false)}
              onAccept={() => {
                setIncoming(false)
                start(log[0])
              }}
            />
          </div>
        )}
        {/* WAWebVoipCallsTabClearCallLogDialog / DeleteSelectedCallsDialog */}
        <Dialog open={confirm !== null} onOpenChange={(o) => !o && setConfirm(null)}>
          <DialogContent className="sm:max-w-[420px]">
            <DialogHeader>
              <DialogTitle>
                {confirm === "clear"
                  ? "Clear call log?"
                  : selected?.size === 1
                    ? "Delete 1 call?"
                    : `Delete ${selected?.size ?? 0} calls?`}
              </DialogTitle>
              <DialogDescription>
                {confirm === "clear"
                  ? "Your call history will be permanently deleted."
                  : selected?.size === 1
                    ? "This call will be permanently deleted from your call log."
                    : "These calls will be permanently deleted from your call log."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button
                variant="destructive"
                onClick={() => {
                  if (confirm === "clear") setEntries([])
                  else if (selected) setEntries((xs) => xs.filter((x) => !selected.has(x.id)))
                  setSelected(null)
                  setConfirm(null)
                }}
              >
                {confirm === "clear" ? "Clear call log" : "Delete"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* WAWebVoipCreateCallLinksPopup */}
        <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
          <DialogContent className="sm:max-w-[440px]">
            <DialogHeader>
              <DialogTitle>New call link</DialogTitle>
            </DialogHeader>
            <CallLinkCard
              url="https://call.example.com/video/k3Fq9xLm2Pa"
              host="Você"
              hostAvatar={<ContactAvatar name="Você" />}
            />
            <label className="flex cursor-pointer items-center justify-between gap-4 py-1">
              <span className="text-base">Require approval to join</span>
              <Switch checked={approval} onCheckedChange={setApproval} />
            </label>
            <div className="flex flex-col">
              <Button variant="ghost" className="justify-start" onClick={() => toast("Link copied")}><Copy /> Copy call link</Button>
              <Button variant="ghost" className="justify-start" onClick={() => toast("Chat picker would open here")}><Send /> Send link to chat</Button>
            </div>
            <DialogFooter>
              <Button
                onClick={() => {
                  setLinkOpen(false)
                  start({ id: "link", name: "Call link", direction: "outgoing", type: "video", time: "" })
                }}
              >
                Join call
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Call a number (dialer pad loads on demand in the web client; rebuilt) */}
        <Dialog open={dialer !== null} onOpenChange={(o) => !o && setDialer(null)}>
          <DialogContent className="sm:max-w-[360px]">
            <DialogHeader>
              <DialogTitle>Call a number</DialogTitle>
            </DialogHeader>
            <Dialpad value={dialer ?? ""} onValueChange={setDialer} />
            {dialer && dialer.replace(/\D/g, "").length >= 6 && (
              /* WAWebDialerUnknownContactWithCallButtons: unknown number + call buttons */
              <div className="flex items-center gap-3 rounded-xl bg-wa-wash px-3 py-2">
                <Avatar><AvatarFallback color="gray"><Users className="size-5" /></AvatarFallback></Avatar>
                <span className="min-w-0 flex-1 truncate text-base tabular-nums">{dialer}</span>
              </div>
            )}
            <div className="flex justify-center gap-6 pt-2">
              {(["voice", "video"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-label={t === "video" ? "Video call" : "Voice call"}
                  disabled={!dialer || dialer.replace(/\D/g, "").length < 6}
                  onClick={() => {
                    start({ id: `dial-${dialer}`, name: dialer!, direction: "outgoing", type: t, time: "" })
                    setDialer(null)
                  }}
                  className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:cursor-default disabled:opacity-40"
                >
                  {t === "video" ? <Video className="size-6" /> : <Phone className="size-6" />}
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Schedule call (WAWebVoipCallsTabScheduleCallModal body loads on demand; rebuilt) */}
        <Dialog open={schedule !== null} onOpenChange={(o) => !o && setSchedule(null)}>
          <DialogContent className="sm:max-w-[440px]">
            <DialogHeader>
              <DialogTitle>Schedule call</DialogTitle>
            </DialogHeader>
            {schedule && (
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-muted-foreground">Call name</span>
                  <Input value={schedule.name} placeholder="Sprint review" onChange={(e) => setSchedule({ ...schedule, name: e.target.value })} />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <Input type="date" value={schedule.date} onChange={(e) => setSchedule({ ...schedule, date: e.target.value })} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm text-muted-foreground">Start time</span>
                    <Input type="time" value={schedule.time} onChange={(e) => setSchedule({ ...schedule, time: e.target.value })} />
                  </label>
                </div>
                <RadioGroup value={schedule.type} onValueChange={(v) => setSchedule({ ...schedule, type: v as CallType })} className="-mx-4 gap-0">
                  <VisibilityOption value="video" title="Video call" />
                  <VisibilityOption value="voice" title="Voice call" />
                </RadioGroup>
              </div>
            )}
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button
                disabled={!schedule?.name.trim()}
                onClick={() => {
                  if (!schedule) return
                  setScheduled((xs) => [...xs, { name: schedule.name.trim(), when: `${schedule.date} · ${schedule.time}`, type: schedule.type }])
                  setSchedule(null)
                  toast("Call scheduled")
                }}
              >
                Schedule
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* WAWebVoipCallsTabDrawerFavorites discard dialog */}
        <Dialog open={discardOpen} onOpenChange={setDiscardOpen}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Discard changes?</DialogTitle>
              <DialogDescription>Your favorites order changes will be lost.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button
                onClick={() => {
                  setDiscardOpen(false)
                  setFavDraft(null)
                }}
              >
                Discard
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={shareNotice === "open"} onOpenChange={(o) => !o && setShareNotice("seen")}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Update app for screen sharing</DialogTitle>
              <DialogDescription>Update WhatsApp for the best screen sharing experience.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                onClick={() => {
                  setShareNotice("seen")
                  setSharing(true)
                }}
              >
                OK
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog open={cameraNotice !== null} onOpenChange={(o) => !o && setCameraNotice(null)}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>{cameraNotice === "auto-off" ? "Video turned off" : "Camera unavailable"}</DialogTitle>
              <DialogDescription>
                {cameraNotice === "auto-off"
                  ? "Your video was turned off because of a poor connection. You can turn it back on at any time."
                  : "Your camera may be in use by another app. Close it and try again."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button>OK</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Toaster />
      </div>
    </TooltipProvider>
  )
}
