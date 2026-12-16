"use client"

import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import { Button } from "@/registry/fastwa/ui/button"
import { CallLinkCard, type CallType } from "@/registry/fastwa/ui/call"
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
import {
  RadioGroup,
  PrivacyVisibilityOption,
} from "@/registry/fastwa/ui/radio-group"
import { Switch } from "@/registry/fastwa/ui/switch"
import { toast } from "@/registry/fastwa/ui/toast"
import { ContactAvatar } from "./contact-avatar"
import { useCalls } from "./use-calls"

/** Confirms clearing the call log or deleting the selected calls. */
export function CallDialogs() {
  const {
    confirm,
    setConfirm,
    selected,
    setEntries,
    setSelected,
    linkOpen,
    setLinkOpen,
    approval,
    setApproval,
    start,
    schedule,
    setSchedule,
    setScheduled,
    discardOpen,
    setDiscardOpen,
    setFavDraft,
    shareNotice,
    setShareNotice,
    setSharing,
    cameraNotice,
    setCameraNotice,
  } = useCalls()
  return (
    <>
      <Dialog
        open={confirm !== null}
        onOpenChange={(o) => !o && setConfirm(null)}
      >
        <DialogContent size="md">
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
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirm === "clear") setEntries([])
                else if (selected)
                  setEntries((xs) => xs.filter((x) => !selected.has(x.id)))
                setSelected(null)
                setConfirm(null)
              }}
            >
              {confirm === "clear" ? "Clear call log" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>New call link</DialogTitle>
          </DialogHeader>
          <CallLinkCard
            url="https://call.example.com/video/k3Fq9xLm2Pa"
            host="Me"
            hostAvatar={<ContactAvatar name="Me" />}
          />
          <label className="flex cursor-pointer items-center justify-between gap-4 py-1">
            <span className="text-base">Require approval to join</span>
            <Switch checked={approval} onCheckedChange={setApproval} />
          </label>
          <div className="flex flex-col">
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => toast("Link copied")}
            >
              <IcContentCopy /> Copy call link
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => toast("Chat picker would open here")}
            >
              <IcSendFilled /> Send link to chat
            </Button>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                setLinkOpen(false)
                start({
                  id: "link",
                  name: "Call link",
                  direction: "outgoing",
                  type: "video",
                  time: "",
                })
              }}
            >
              Join call
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule call */}
      <Dialog
        open={schedule !== null}
        onOpenChange={(o) => !o && setSchedule(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Schedule call</DialogTitle>
          </DialogHeader>
          {schedule && (
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-muted-foreground">Call name</span>
                <Input
                  value={schedule.name}
                  placeholder="Sprint review"
                  onChange={(e) =>
                    setSchedule({ ...schedule, name: e.target.value })
                  }
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <Input
                    type="date"
                    value={schedule.date}
                    onChange={(e) =>
                      setSchedule({ ...schedule, date: e.target.value })
                    }
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-muted-foreground">
                    Start time
                  </span>
                  <Input
                    type="time"
                    value={schedule.time}
                    onChange={(e) =>
                      setSchedule({ ...schedule, time: e.target.value })
                    }
                  />
                </label>
              </div>
              <RadioGroup
                value={schedule.type}
                onValueChange={(v) =>
                  setSchedule({ ...schedule, type: v as CallType })
                }
                className="-mx-4 gap-0"
              >
                <PrivacyVisibilityOption value="video" title="Video call" />
                <PrivacyVisibilityOption value="voice" title="Voice call" />
              </RadioGroup>
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!schedule?.name.trim()}
              onClick={() => {
                if (!schedule) return
                setScheduled((xs) => [
                  ...xs,
                  {
                    name: schedule.name.trim(),
                    when: `${schedule.date} · ${schedule.time}`,
                    type: schedule.type,
                  },
                ])
                setSchedule(null)
                toast("Call scheduled")
              }}
            >
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Discard changes to favorites */}
      <Dialog open={discardOpen} onOpenChange={setDiscardOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Discard changes?</DialogTitle>
            <DialogDescription>
              Your favorites order changes will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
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

      <Dialog
        open={shareNotice === "open"}
        onOpenChange={(o) => !o && setShareNotice("seen")}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Update app for screen sharing</DialogTitle>
            <DialogDescription>
              Update WhatsApp for the best screen sharing experience.
            </DialogDescription>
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
      <Dialog
        open={cameraNotice !== null}
        onOpenChange={(o) => !o && setCameraNotice(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {cameraNotice === "auto-off"
                ? "Video turned off"
                : "Camera unavailable"}
            </DialogTitle>
            <DialogDescription>
              {cameraNotice === "auto-off"
                ? "Your video was turned off because of a poor connection. You can turn it back on at any time."
                : "Your camera may be in use by another app. Close it and try again."}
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
