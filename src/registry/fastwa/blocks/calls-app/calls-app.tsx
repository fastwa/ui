"use client"

import * as React from "react"
import { Phone, PhoneCall, Users } from "lucide-react"

import { Avatar, AvatarFallback, getAvatarColor } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  CallGrid,
  CallHeader,
  CallLinkItem,
  CallLogItem,
  CallScreen,
  DefaultCallControls,
  IncomingCall,
  ParticipantTile,
  type CallDirection,
  type CallType,
} from "@/registry/fastwa/ui/call"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { TooltipProvider } from "@/registry/fastwa/ui/tooltip"

type LogEntry = {
  id: string
  name: string
  direction: CallDirection
  type: CallType
  time: string
  count?: number
  group?: boolean
}

const log: LogEntry[] = [
  { id: "1", name: "Marina Costa", direction: "incoming", type: "video", time: "10:12" },
  { id: "2", name: "Lucas Almeida", direction: "missed", type: "voice", time: "09:40", count: 2 },
  { id: "3", name: "Equipe Produto", direction: "outgoing", type: "video", time: "Yesterday", group: true },
  { id: "4", name: "Rafael Souza", direction: "outgoing", type: "voice", time: "Tuesday" },
  { id: "5", name: "Beatriz Lima", direction: "missed", type: "video", time: "Monday" },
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
  const [incoming, setIncoming] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [cameraOff, setCameraOff] = React.useState(false)
  const [sharing, setSharing] = React.useState(false)
  const elapsed = useTimer(!!active)

  const start = (entry: LogEntry) => {
    setActive(entry)
    setMuted(false)
    setCameraOff(entry.type === "voice")
  }

  return (
    <TooltipProvider>
      <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
        <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
          <div className="flex h-16 shrink-0 items-center gap-1 px-5">
            <PanelTitle>Calls</PanelTitle>
            <Button variant="ghost" size="icon" aria-label="New call" onClick={() => setIncoming(true)}>
              <PhoneCall />
            </Button>
          </div>
          <div className="px-4 pb-3">
            <SearchInput placeholder="Search name or number" />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <h3 className="px-6 pt-2 pb-1 text-sm font-medium text-muted-foreground">Favorites</h3>
            <CallLinkItem />
            <h3 className="px-6 pt-4 pb-1 text-sm font-medium text-muted-foreground">Recent</h3>
            <div role="list">
              {log.map((e) => (
                <CallLogItem
                  key={e.id}
                  avatar={<ContactAvatar name={e.name} group={e.group} />}
                  name={e.name}
                  direction={e.direction}
                  type={e.type}
                  time={e.time}
                  count={e.count}
                  onCall={() => start(e)}
                />
              ))}
            </div>
          </div>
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
            <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash p-8 text-center">
              <span className="flex size-20 items-center justify-center rounded-full bg-wa-highlight text-muted-foreground">
                <Phone className="size-9" />
              </span>
              <h2 className="text-[32px] leading-10 font-light">Calls</h2>
              <p className="max-w-[420px] text-sm text-muted-foreground">
                Make calls to your contacts. Pick a recent call or start a new one.
              </p>
              <Button variant="tonal" onClick={() => setIncoming(true)}>Simulate incoming call</Button>
            </div>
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
      </div>
    </TooltipProvider>
  )
}
