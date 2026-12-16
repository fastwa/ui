"use client"

import * as React from "react"
import { Button } from "@/registry/fastwa/ui/button"
import { DatePicker, useDatePicker } from "@/registry/fastwa/ui/date-picker"
import { ExternalLinkPopupContent } from "@/registry/fastwa/ui/message-attachments"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { Input } from "@/registry/fastwa/ui/input"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { toast } from "@/registry/fastwa/ui/toast"
import { PipSharedVideoPlayer } from "@/registry/fastwa/ui/media-viewer"
import { EMPTY_POLL, PollComposer } from "@/registry/fastwa/ui/poll-composer"
import { previewOf } from "./data"
import { ReactionEmojis } from "./pickers"
import { useChat } from "./use-chat"

function ScheduleDate() {
  const { scheduleDate, setScheduleDate } = useChat()
  const picker = useDatePicker({
    value: scheduleDate,
    onValueChange: setScheduleDate,
  })
  return <DatePicker state={picker} className="flex-1" disablePast />
}

function PipVideo() {
  const { pip, setPip } = useChat()
  const [fullscreen, setFullscreen] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  return (
    pip && (
      <PipSharedVideoPlayer
        title={pip.title}
        href={pip.url}
        fullscreen={fullscreen}
        onFullscreenChange={setFullscreen}
        progress={progress}
        onProgressChange={setProgress}
        onClose={() => setPip(null)}
      />
    )
  )
}

export function MessageDialogs() {
  const [poll, setPoll] = React.useState(EMPTY_POLL)
  const {
    pollVariant,
    pollOpen,
    setPollOpen,
    send,
    scheduling,
    setScheduling,
    scheduleDate,
    setScheduledCount,
    updateChat,
    active,
    scheduledCount,
    scheduleLimit,
    setScheduleLimit,
    replies,
    setReplies,
    messages,
    reactFor,
    setReactFor,
    react,
    openLink,
    setOpenLink,
    pip,
    editing,
    setEditing,
    setMessages,
    editLimit,
    setEditLimit,
    pinning,
    setPinning,
    pinned,
    setPinned,
    pinFor,
    setPinFor,
    quarantine,
    setQuarantine,
  } = useChat()
  return (
    <>
      <PollComposer
        variant={pollVariant}
        value={poll}
        onValueChange={setPoll}
        open={pollOpen}
        onOpenChange={setPollOpen}
        onSubmit={(p) =>
          send({
            kind: "poll",
            question: p.question,
            selected: [],
            options: p.options.map((label, i) => ({
              id: String(i),
              label,
              votes: 0,
            })),
          })
        }
      />
      <Dialog
        open={scheduling !== null}
        onOpenChange={(o) => !o && setScheduling(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Schedule message</DialogTitle>
          </DialogHeader>
          <Input
            aria-label="Message"
            placeholder="Type a message"
            value={scheduling ?? ""}
            onChange={(e) => setScheduling(e.target.value)}
          />
          <div className="flex gap-3">
            <ScheduleDate />
            <label className="flex w-28 flex-col gap-1">
              <span className="text-xs text-muted-foreground">Time</span>
              <input
                aria-label="Time"
                type="time"
                defaultValue="09:00"
                className="h-9 border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary"
              />
            </label>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!scheduling?.trim() || !scheduleDate}
              onClick={() => {
                setScheduledCount((n) => n + 1)
                updateChat(active.id, {
                  preview: "You scheduled a message",
                  scheduled: true,
                })
                setScheduling(null)
                toast("Scheduled", {
                  action: {
                    label: "Review scheduled messages",
                    onClick: () =>
                      toast(`${scheduledCount + 1} scheduled messages`),
                  },
                })
              }}
            >
              Schedule message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={scheduleLimit} onOpenChange={setScheduleLimit}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Schedule message</DialogTitle>
            <DialogDescription>
              You&apos;ve reached the maximum number of messages you can
              schedule.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => toast(`${scheduledCount} scheduled messages`)}
            >
              Review scheduled messages
            </Button>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={replies !== null}
        onOpenChange={(o) => !o && setReplies(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Replies</DialogTitle>
            <DialogDescription>
              {replies ? previewOf(replies) : ""}
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-2 text-sm">
            {replies &&
              messages
                .filter((x) => x.quote?.text === previewOf(replies))
                .map((x) => (
                  <li key={x.id} className="rounded-lg bg-wa-wash px-3 py-2">
                    <span className="block text-xs font-medium text-primary">
                      {x.from === "me" ? "You" : x.from}
                    </span>
                    {previewOf(x)}
                  </li>
                ))}
          </ul>
        </DialogContent>
      </Dialog>
      {/* "React" menu item: full reaction picker */}
      <Dialog
        open={reactFor !== null}
        onOpenChange={(o) => !o && setReactFor(null)}
      >
        <DialogContent
          className="overflow-hidden p-0 sm:max-w-[360px]"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">React</DialogTitle>
          <ReactionEmojis
            className="h-[360px]"
            onSelect={(e) => {
              if (reactFor) react(reactFor, e)
              setReactFor(null)
            }}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={openLink !== null}
        onOpenChange={(o) => !o && setOpenLink(null)}
      >
        <DialogContent size="md" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Open this link?</DialogTitle>
          {openLink && (
            <ExternalLinkPopupContent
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
      {pip && <PipVideo />}
      <Dialog
        open={editing !== null}
        onOpenChange={(o) => !o && setEditing(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Edit message</DialogTitle>
          </DialogHeader>
          <Input
            aria-label="Edit message"
            value={editing?.text ?? ""}
            onChange={(e) =>
              setEditing((x) => x && { ...x, text: e.target.value })
            }
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              aria-label="Send edited message"
              disabled={!editing?.text.trim()}
              onClick={() => {
                const ed = editing!
                setMessages((ms) =>
                  ms.map((x) =>
                    x.id === ed.id && x.kind === "text"
                      ? { ...x, text: ed.text.trim(), edited: true }
                      : x
                  )
                )
                setEditing(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={editLimit} onOpenChange={setEditLimit}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Time limit has passed</DialogTitle>
            <DialogDescription>
              You have 15 minutes to start and then finish editing a message.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 3 pins per chat; the 4th replaces the oldest */}
      <Dialog
        open={pinning !== null}
        onOpenChange={(o) => !o && setPinning(null)}
      >
        <DialogContent size="md">
          {pinning && pinned.length >= 3 && !pinned.includes(pinning.id) ? (
            <>
              <DialogHeader>
                <DialogTitle>Replace oldest pin?</DialogTitle>
                <DialogDescription>
                  Your new pin will replace the oldest one.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={() => setPinned((p) => p.slice(1))}>
                  Continue
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>
                  {pinned.length
                    ? "Choose how long your new pin lasts"
                    : "Choose how long your pin lasts"}
                </DialogTitle>
                <DialogDescription>
                  You can unpin at any time.
                  {pinning?.disappearing
                    ? " Message may disappear before the pin."
                    : ""}
                </DialogDescription>
              </DialogHeader>
              <RadioGroup
                value={pinFor}
                onValueChange={setPinFor}
                className="gap-0"
              >
                {["24 hours", "7 days", "30 days"].map((d) => (
                  <label
                    key={d}
                    className="flex h-12 cursor-pointer items-center gap-4 px-1 text-base"
                  >
                    <RadioGroupItem value={d} /> {d}
                  </label>
                ))}
              </RadioGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button
                  onClick={() => {
                    setPinned((p) => [
                      ...p.filter((x) => x !== pinning!.id),
                      pinning!.id,
                    ])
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

      <Dialog open={quarantine} onOpenChange={setQuarantine}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              Attachment blocked by strict account settings
            </DialogTitle>
            <DialogDescription>
              Files from unknown senders may put your personal info or device
              security at risk. Only unblock this attachment if you trust this
              sender.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
