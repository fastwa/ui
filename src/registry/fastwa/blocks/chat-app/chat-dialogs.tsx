"use client"

import { IcAttachFile } from "@/registry/fastwa/icons/ic-attach-file"
import { IcBookmark } from "@/registry/fastwa/icons/ic-bookmark"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcDisappearingMessages } from "@/registry/fastwa/icons/ic-disappearing-messages"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcLocationOn } from "@/registry/fastwa/icons/ic-location-on"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcPrivacyTip } from "@/registry/fastwa/icons/ic-privacy-tip"
import { IcShieldVerified } from "@/registry/fastwa/icons/ic-shield-verified"
import { IcStatus } from "@/registry/fastwa/icons/ic-status"
import { Button } from "@/registry/fastwa/ui/button"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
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
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"
import { useChat } from "./use-chat"

export function ChatDialogs() {
  const {
    shortcutsOpen,
    setShortcutsOpen,
    approveConfirm,
    setApproveConfirm,
    setPerms,
    e2eOpen,
    setE2eOpen,
    active,
    ephemeralPick,
    setEphemeralPick,
    setEphemeral,
    setEphemeralNux,
    ephemeralNux,
    kicNux,
    setKicNux,
    unmuteAsk,
    setUnmuteAsk,
    updateChat,
  } = useChat()
  return (
    <>
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
      <Dialog open={approveConfirm} onOpenChange={setApproveConfirm}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              Approve all pending requests to join this group?
            </DialogTitle>
            <DialogDescription>
              If this setting is turned off, all pending requests to join this
              group will be approved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setPerms((p) => ({ ...p, approve: false }))
                setApproveConfirm(false)
              }}
            >
              Turn off
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={e2eOpen} onOpenChange={setE2eOpen}>
        <DialogContent size="md">
          <div className="mx-auto mt-4 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
            <IcLock className="size-8" />
          </div>
          <DialogHeader className="items-center text-center">
            {active.id === "4" && (
              <p className="text-sm">
                WhatsApp secures your conversations with end-to-end encryption.
              </p>
            )}
            <DialogTitle>
              {active.group
                ? "Your chats and calls are private"
                : "Your chat is private"}
            </DialogTitle>
            <DialogDescription>
              End-to-end encryption keeps your personal messages and calls
              between you and the people you choose. No one outside of the chat,
              not even WhatsApp, can read, listen to, or share them. This
              includes your:
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-3 py-1 text-sm">
            {[
              [IcChat, "Text and voice messages"],
              [IcCall, "Audio and video calls"],
              [IcAttachFile, "Photos, videos and documents"],
              [IcLocationOn, "Location sharing"],
              [IcStatus, "Statuses"],
            ].map(([Icon, t]) => {
              const I = Icon as typeof IcCall
              return (
                <li key={t as string} className="flex items-center gap-3">
                  <I className="size-5 text-muted-foreground" />
                  {t as string}
                </li>
              )
            })}
          </ul>
          <DialogFooter className="sm:justify-between">
            <Button
              variant="borderless"
              onClick={() => toast("Help article would open here")}
            >
              Learn more
            </Button>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Timer picker */}
      <Dialog
        open={ephemeralPick !== null}
        onOpenChange={(o) => !o && setEphemeralPick(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Disappearing messages</DialogTitle>
            <DialogDescription>
              For more privacy and storage, all new messages will disappear for
              everyone in this chat after the selected duration.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            value={ephemeralPick ?? "Off"}
            onValueChange={setEphemeralPick}
            className="gap-0"
          >
            {["24 hours", "7 days", "90 days", "After reading", "Off"].map(
              (d) => (
                <label
                  key={d}
                  className="flex h-12 cursor-pointer items-center gap-4 px-1 text-base"
                >
                  <RadioGroupItem value={d} /> {d}
                </label>
              )
            )}
          </RadioGroup>
          {ephemeralPick === "After reading" && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                After reading timer
              </span>
              : New messages will disappear for each member of the chat after
              they&apos;ve read them. Unread messages will disappear in 24
              hours.
            </p>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                const v = ephemeralPick ?? "Off"
                setEphemeral((e) => ({ ...e, [active.id]: v }))
                setEphemeralPick(null)
                if (v !== "Off") setEphemeralNux(v)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={ephemeralNux !== null}
        onOpenChange={(o) => !o && setEphemeralNux(null)}
      >
        <DialogContent size="md">
          <div className="mx-auto mt-2 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
            <IcDisappearingMessages className="size-8" />
          </div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>Disappearing messages are on in this chat</DialogTitle>
            <DialogDescription>
              This increases your privacy and can improve storage on your
              device.
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex gap-3">
              <IcDisappearingMessages className="size-5 shrink-0 text-muted-foreground" />
              {ephemeralNux === "After reading"
                ? "With the after reading timer, messages disappear after they're read. Unread messages will disappear after 24 hours."
                : "New messages disappear after the selected duration, except when kept."}
            </li>
            <li className="flex gap-3">
              <IcBookmark className="size-5 shrink-0 text-muted-foreground" />
              Anyone can keep or unkeep messages in the chat. Group admins can
              limit this.
            </li>
            <li className="flex gap-3">
              <IcPrivacyTip className="size-5 shrink-0 text-muted-foreground" />
              People may find other ways to save messages.
            </li>
          </ul>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="w-full">OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={kicNux === "open"}
        onOpenChange={(o) => !o && setKicNux("seen")}
      >
        <DialogContent size="md">
          <div className="mx-auto mt-2 flex size-16 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
            <IcBookmark className="size-8" />
          </div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>
              You can now keep messages in the chat from disappearing
            </DialogTitle>
          </DialogHeader>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex gap-3">
              <IcBookmark className="size-5 shrink-0 text-muted-foreground" />
              Keep messages you want to refer back to by selecting the bookmark
              icon.
            </li>
            <li className="flex gap-3">
              <IcGroup className="size-5 shrink-0 text-muted-foreground" />
              Kept messages will not disappear from the chat, and everyone can
              see them.
            </li>
            <li className="flex gap-3">
              <IcShieldVerified className="size-5 shrink-0 text-muted-foreground" />
              Anyone can keep messages in the chat, but you have the final say
              if your messages are kept or not. If you unkeep your message, no
              one can keep it again.
            </li>
          </ul>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="w-full">OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={unmuteAsk} onOpenChange={setUnmuteAsk}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {active.group ? "Unmute this group?" : "Unmute this chat?"}
            </DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                updateChat(active.id, { muted: false })
                setUnmuteAsk(false)
              }}
            >
              Unmute
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
