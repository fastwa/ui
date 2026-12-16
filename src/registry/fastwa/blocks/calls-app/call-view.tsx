"use client"

import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCallEndFilled } from "@/registry/fastwa/icons/ic-call-end-filled"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDialpad } from "@/registry/fastwa/icons/ic-dialpad"
import { IcLink } from "@/registry/fastwa/icons/ic-link"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"
import { Button } from "@/registry/fastwa/ui/button"
import {
  CallGrid,
  CallLogEntryDetails,
  CallHeader,
  VoipCallsTabEmptyState,
  CallScreen,
  DefaultCallControls,
  ParticipantTile,
} from "@/registry/fastwa/ui/call"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import { ContactAvatar } from "./contact-avatar"
import { useCalls } from "./use-calls"

export function CallView() {
  const {
    active,
    poppedOut,
    setActive,
    phase,
    cameraOff,
    elapsed,
    muted,
    sharing,
    setMuted,
    setCameraNotice,
    setCameraOff,
    shareNotice,
    setShareNotice,
    setSharing,
    setOngoing,
    info,
    setInfo,
    start,
    setNewCall,
    setLinkOpen,
    openDialer,
  } = useCalls()
  return (
    <main className="flex min-w-0 flex-1 flex-col">
      {active && poppedOut ? (
        <div className="dark flex min-h-0 flex-1 flex-col items-center justify-center gap-6 bg-[#0b141a] text-white">
          <Spinner size={32} className="text-white/70" />
          <p className="text-base text-white/80">Opening in another window…</p>
          <Button variant="destructive" onClick={() => setActive(null)}>
            <IcCallEndFilled /> End call
          </Button>
        </div>
      ) : active ? (
        <CallScreen>
          <CallHeader
            title={active.name}
            status={
              phase === "calling" && active.id === "link"
                ? "Connecting..."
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
                <ParticipantTile
                  name="Ana"
                  speaking
                  avatar={<ContactAvatar name="Ana" size="lg" />}
                />
                <ParticipantTile
                  name="Pedro"
                  muted
                  avatar={<ContactAvatar name="Pedro" size="lg" />}
                />
                <ParticipantTile
                  name="Carla"
                  status="Ringing…"
                  avatar={<ContactAvatar name="Carla" size="lg" />}
                />
                <ParticipantTile
                  name="You"
                  muted={muted}
                  self
                  avatar={<ContactAvatar name="Me" size="lg" />}
                />
              </>
            ) : (
              <ParticipantTile
                name={active.name}
                status={
                  phase === "calling"
                    ? "Calling…"
                    : phase === "reconnecting"
                      ? "Reconnecting..."
                      : undefined
                }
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
            onToggleCamera={() =>
              cameraOff && active.id.startsWith("dial-")
                ? setCameraNotice("unavailable")
                : setCameraOff((c) => !c)
            }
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
        <div
          key={info.id}
          className="flex min-h-0 flex-1 flex-col bg-background duration-200 animate-in fade-in-0"
        >
          <div className="flex h-16 shrink-0 items-center gap-3 border-b px-6">
            <h2 className="flex-1 text-base">Call info</h2>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close call info"
              onClick={() => setInfo(null)}
            >
              <IcClose />
            </Button>
          </div>
          <div className="mx-auto w-full max-w-[520px] overflow-y-auto px-6 py-6">
            <CallLogEntryDetails
              dataUsage={
                info.direction === "missed"
                  ? undefined
                  : info.type === "video"
                    ? "4.8 MB"
                    : "1.2 MB"
              }
              direction={info.direction}
              type={info.type}
              time={info.time}
              header={
                <div className="flex flex-col items-center gap-3 pb-2">
                  <ContactAvatar
                    name={info.name}
                    group={info.group}
                    size="lg"
                  />
                  <span className="text-xl">{info.name}</span>
                  <ActionTileGroup>
                    <ActionTile
                      icon={<IcCall />}
                      label="Voice"
                      onClick={() => start({ ...info, type: "voice" })}
                    />
                    <ActionTile
                      icon={<IcVideocam />}
                      label="Video"
                      onClick={() => start({ ...info, type: "video" })}
                    />
                  </ActionTileGroup>
                </div>
              }
              participants={
                info.group
                  ? [
                      {
                        id: "ana",
                        name: "Ana",
                        state: "caller" as const,
                        avatar: <ContactAvatar name="Ana" />,
                        onCall: (t) =>
                          start({
                            ...info,
                            id: "p-ana",
                            name: "Ana",
                            group: false,
                            type: t,
                          }),
                      },
                      {
                        id: "pedro",
                        name: "Pedro",
                        state: "joined" as const,
                        avatar: <ContactAvatar name="Pedro" />,
                        onCall: (t) =>
                          start({
                            ...info,
                            id: "p-pedro",
                            name: "Pedro",
                            group: false,
                            type: t,
                          }),
                      },
                      {
                        id: "carla",
                        name: "Carla",
                        state: "missed" as const,
                        avatar: <ContactAvatar name="Carla" />,
                        onCall: (t) =>
                          start({
                            ...info,
                            id: "p-carla",
                            name: "Carla",
                            group: false,
                            type: t,
                          }),
                      },
                    ]
                  : undefined
              }
            >
              {info.count && info.count > 1 && (
                <p className="mt-2 pl-8 text-sm text-muted-foreground">
                  {info.count} calls
                </p>
              )}
            </CallLogEntryDetails>
          </div>
        </div>
      ) : (
        <VoipCallsTabEmptyState>
          <ActionTile
            variant="circle"
            tone="primary"
            icon={<IcVideocam />}
            label="Start call"
            onClick={() => setNewCall(true)}
          />
          <ActionTile
            variant="circle"
            icon={<IcLink />}
            label="New call link"
            onClick={() => setLinkOpen(true)}
          />
          <ActionTile
            variant="circle"
            icon={<IcDialpad />}
            label="Call a number"
            onClick={openDialer}
          />
        </VoipCallsTabEmptyState>
      )}
    </main>
  )
}
