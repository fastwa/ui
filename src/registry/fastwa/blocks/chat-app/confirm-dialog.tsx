"use client"

import { Button } from "@/registry/fastwa/ui/button"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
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
import { ConfirmContacts } from "./confirm-contacts"
import { ConfirmGroups } from "./confirm-groups"
import { ConfirmMessages } from "./confirm-messages"
import { useChat } from "./use-chat"

export function ConfirmDialog() {
  const {
    confirm,
    setConfirm,
    setReportToo,
    setChats,
    setPanel,
    setActiveId,
    keepStarred,
    setKeepStarred,
    active,
    setMessages,
    updateChat,
    selecting,
    setSelecting,
  } = useChat()
  return (
    <Dialog
      open={confirm !== null}
      onOpenChange={(o) => {
        if (!o) setConfirm(null)
        setReportToo(false)
      }}
    >
      <DialogContent
        className={
          confirm?.kind === "deleteMessages"
            ? "rounded-3xl sm:max-w-[300px]"
            : "sm:max-w-[440px]"
        }
      >
        <ConfirmContacts />
        <ConfirmMessages />
        <ConfirmGroups />
        {confirm?.kind === "deleteChat" && (
          <>
            <DialogHeader>
              <DialogTitle>
                {confirm.chat.group
                  ? confirm.chat.community
                    ? "Exit group and community?"
                    : `Exit ${confirm.chat.name}?`
                  : "Delete this chat?"}
              </DialogTitle>
              <DialogDescription>
                {confirm.chat.group
                  ? confirm.chat.community
                    ? "By exiting this group you will also exit and lose access to the community."
                    : "Only group admins will be notified that you left the group."
                  : "Messages will only be removed from this device."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                variant="destructive"
                onClick={() => {
                  setChats((cs) => cs.filter((c) => c.id !== confirm.chat.id))
                  setPanel(null)
                  setActiveId("1")
                  setConfirm(null)
                }}
              >
                {confirm.chat.group ? "Exit" : "Delete chat"}
              </Button>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "guide" && (
          /* Browser permission blocked */
          <>
            <DialogHeader>
              <DialogTitle>Allow camera and microphone</DialogTitle>
              <DialogDescription>
                To make video calls, allow access to your camera and microphone
                in your browser&apos;s address bar. If you&apos;ve already
                updated your permission settings, reload WhatsApp Web for the
                change to take effect.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "clear" && (
          <>
            <DialogHeader>
              <DialogTitle>Clear this chat?</DialogTitle>
              <DialogDescription>
                This chat will be empty but will remain in your chat list.
              </DialogDescription>
            </DialogHeader>
            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox
                checked={keepStarred}
                onCheckedChange={(v) => setKeepStarred(!!v)}
              />
              Keep starred messages
            </label>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                variant="destructive"
                onClick={() => {
                  if (confirm.chat.id === active.id) setMessages([])
                  updateChat(confirm.chat.id, { preview: "" })
                  setConfirm(null)
                }}
              >
                Clear chat
              </Button>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "pinLimit" && (
          <>
            <DialogHeader>
              <DialogTitle>Pin chat</DialogTitle>
              <DialogDescription>
                Some of your pinned chats can&apos;t be seen on this device. To
                pin a different chat, unpin all chats first.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={() => {
                  setChats((cs) => cs.map((c) => ({ ...c, pinned: false })))
                  setConfirm(null)
                }}
              >
                Unpin all
              </Button>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "lockArchived" && (
          <>
            <DialogHeader>
              <DialogTitle>Lock chat</DialogTitle>
              <DialogDescription>
                This chat will be unarchived and moved to Locked chats.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={() => {
                  updateChat(confirm.chat.id, { archived: false, locked: true })
                  setConfirm(null)
                }}
              >
                Lock chat
              </Button>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "markAll" && (
          <>
            <DialogHeader>
              <DialogTitle>Mark all chats as read?</DialogTitle>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={() => {
                  setChats((cs) => cs.map((c) => ({ ...c, unread: undefined })))
                  setConfirm(null)
                }}
              >
                Mark all as read
              </Button>
            </DialogFooter>
          </>
        )}
        {confirm?.kind === "lockApp" && (
          <>
            <DialogHeader>
              <DialogTitle>Lock app?</DialogTitle>
              <DialogDescription>
                Some of your messages are still sending.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={() => {
                  setConfirm(null)
                  toast("App lock: WhatsApp locked")
                }}
              >
                Lock
              </Button>
            </DialogFooter>
          </>
        )}
        {(confirm?.kind === "clearSelected" ||
          confirm?.kind === "deleteSelected") && (
          <>
            <DialogHeader>
              <DialogTitle>
                {confirm.kind === "clearSelected"
                  ? "Clear selected chats"
                  : "Delete selected chats"}
                ?
              </DialogTitle>
              {confirm.kind === "clearSelected" && (
                <DialogDescription>
                  This chat will be empty but will remain in your chat list.
                </DialogDescription>
              )}
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                variant="destructive"
                onClick={() => {
                  const ids = selecting ?? []
                  if (confirm.kind === "clearSelected")
                    setChats((cs) =>
                      cs.map((c) =>
                        ids.includes(c.id) ? { ...c, preview: "" } : c
                      )
                    )
                  else setChats((cs) => cs.filter((c) => !ids.includes(c.id)))
                  setSelecting(null)
                  setConfirm(null)
                }}
              >
                {confirm.kind === "clearSelected"
                  ? "Clear chat"
                  : "Delete chat"}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
