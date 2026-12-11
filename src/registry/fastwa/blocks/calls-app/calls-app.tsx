"use client"

import * as React from "react"
import { CalendarClock, CheckSquare, Copy, Grid3x3, Link2, MoreVertical, Phone, PhoneCall, Send, Trash2, Users, Video } from "lucide-react"

import { Avatar, AvatarFallback, getAvatarColor } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  CallActionItem,
  CallGrid,
  CallHeader,
  CallsEmptyState,
  CallsEmptyTile,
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

function ContactAvatar({ name, group, size = "md" }: { name: string; group?: boolean; size?: "md" | "lg" | "xl" }) {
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
  const [incoming, setIncoming] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [cameraOff, setCameraOff] = React.useState(false)
  const [sharing, setSharing] = React.useState(false)
  const elapsed = useTimer(!!active)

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
    setMuted(false)
    setCameraOff(entry.type === "voice")
  }

  return (
    <TooltipProvider>
      <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
        <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
          {newCall ? (
            <SidePanel side="left" className="border-r-0">
              <SidePanelHeader title="New call" variant="back" onClose={() => setNewCall(false)} />
              <div className="px-4 pb-2">
                <SearchInput placeholder="Search name or number" />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <CallActionItem icon={<Link2 />} title="New call link" description="Invite anyone to a call, even if they don't have the app" onClick={() => setLinkOpen(true)} />
                <CallActionItem icon={<Grid3x3 />} title="Call a number" onClick={() => toast("Dialer would open here")} />
                <CallActionItem icon={<CalendarClock />} title="Schedule call" onClick={() => toast("Schedule call flow would open here")} />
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
                    <DropdownMenuItem onSelect={() => setSelected(new Set())}><CheckSquare /> Select calls</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onSelect={() => setConfirm("clear")}><Trash2 /> Clear call log</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="px-4 pb-3">
                <SearchInput placeholder="Search name or number" />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <h3 className="px-6 pt-2 pb-1 text-sm text-muted-foreground">Favorites</h3>
                <CallLinkItem onClick={() => setLinkOpen(true)} />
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
                          onClick={() => (selected ? toggle(e.id) : start(e))}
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
          {active ? (
            <CallScreen>
              <CallHeader
                title={active.name}
                status={cameraOff && active.type === "voice" ? elapsed : `${elapsed} · Video call`}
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
                    speaking={!muted}
                    avatar={<ContactAvatar name={active.name} size="xl" />}
                  />
                )}
              </CallGrid>
              <DefaultCallControls
                muted={muted}
                cameraOff={cameraOff}
                sharing={sharing}
                onToggleMute={() => setMuted((m) => !m)}
                onToggleCamera={() => setCameraOff((c) => !c)}
                onToggleShare={() => setSharing((s) => !s)}
                onAddParticipant={() => {}}
                onMore={() => {}}
                onEnd={() => setActive(null)}
              />
            </CallScreen>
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
              <CallsEmptyTile icon={<Grid3x3 />} onClick={() => toast("Dialer would open here")}>Call a number</CallsEmptyTile>
              <CallsEmptyTile icon={<CalendarClock />} onClick={() => toast("Schedule call flow would open here")}>Schedule call</CallsEmptyTile>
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

        <Toaster />
      </div>
    </TooltipProvider>
  )
}
