"use client"

import { Button } from "@/registry/fastwa/ui/button"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { toast } from "@/registry/fastwa/ui/toast"
import { MISSING_MEDIA } from "@/registry/fastwa/ui/message-media"
import { type Message } from "./data"
import { useChat } from "./use-chat"

export function ConfirmMessages() {
  const {
    confirm,
    messages,
    setMessages,
    setMsgSelect,
    setConfirm,
    active,
    reportToo,
    setReportToo,
    updateChat,
  } = useChat()
  return (
    <>
      {confirm?.kind === "deleteMessages" &&
        (() => {
          const n = confirm.ids.length
          const allMine = messages
            .filter((x) => confirm.ids.includes(x.id))
            .every((x) => x.from === "me" && !x.revoked)
          const remove = (everyone: boolean) => {
            setMessages((ms) =>
              everyone
                ? ms.map((x) =>
                    confirm.ids.includes(x.id)
                      ? ({
                          id: x.id,
                          kind: "text",
                          from: x.from,
                          time: x.time,
                          text: "",
                          revoked: true,
                        } as Message)
                      : x
                  )
                : ms.filter((x) => !confirm.ids.includes(x.id))
            )
            setMsgSelect(null)
            setConfirm(null)
            toast(n === 1 ? "Message deleted" : `${n} messages deleted`)
          }
          return (
            <>
              <DialogHeader className="items-center text-center">
                <DialogTitle className="text-2xl font-normal">
                  {n === 1 ? "Delete message?" : `Delete ${n} messages?`}
                </DialogTitle>
              </DialogHeader>
              {/* Stacked pill actions, as in the web client */}
              <div className="flex flex-col gap-3">
                {allMine && (
                  <Button
                    variant="outline"
                    className="h-11 w-full text-wa-negative-emphasized ring-border hover:bg-wa-negative-deemphasized"
                    onClick={() => remove(true)}
                  >
                    Delete for everyone
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="h-11 w-full ring-border"
                  onClick={() => remove(false)}
                >
                  Delete for me
                </Button>
                <DialogClose asChild>
                  <Button variant="borderless" className="h-11 w-full">
                    Cancel
                  </Button>
                </DialogClose>
              </div>
            </>
          )
        })()}
      {confirm?.kind === "reportMessage" && (
        <>
          <DialogHeader>
            <DialogTitle>
              {active.group
                ? "Report this group to WhatsApp?"
                : "Report this contact to WhatsApp?"}
            </DialogTitle>
            <DialogDescription>
              {active.group
                ? "This message will be forwarded to WhatsApp. No one in this group will be notified."
                : "This message will be forwarded to WhatsApp. This contact won't be notified."}
            </DialogDescription>
          </DialogHeader>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <Checkbox
              checked={reportToo}
              onCheckedChange={(v) => setReportToo(!!v)}
            />
            <span>
              {active.group ? "Exit group and clear chat" : "Block contact"}
              {reportToo && !active.group && (
                <span className="block text-muted-foreground">
                  This person won&apos;t be able to message or call you.
                  You&apos;ll still see each other&apos;s messages in groups.
                </span>
              )}
            </span>
          </label>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (reportToo && !active.group)
                  updateChat(active.id, { blocked: true })
                toast("Thank you for reporting", {
                  description:
                    "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone.",
                })
                setConfirm(null)
              }}
            >
              Report
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "adminReview" && (
        <>
          <DialogHeader>
            <DialogTitle>Send for admin review?</DialogTitle>
            <DialogDescription>
              This message will be sent to group admins for review. Other group
              members won&apos;t be notified.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                const id = toast.loading("Sending for admin review")
                // Demo: reviews of polls fail.
                const fail = confirm.message.kind === "poll"
                setTimeout(
                  () =>
                    fail
                      ? toast.error("Couldn't send for admin review", { id })
                      : toast.success("Sent for admin review", { id }),
                  900
                )
                setConfirm(null)
              }}
            >
              Send
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "docIssue" && (
        <>
          <DialogHeader>
            <DialogTitle>
              {confirm.issue === "pdf"
                ? "Couldn't load this page"
                : confirm.issue === "missing"
                  ? MISSING_MEDIA.document.title
                  : confirm.issue === "harmful"
                    ? "This file may be harmful"
                    : confirm.issue === "unsupported"
                      ? "Download unsupported file?"
                      : "Can't send changed file"}
            </DialogTitle>
            <DialogDescription>
              {confirm.issue === "pdf"
                ? "Try downloading the document to open it on your computer."
                : confirm.issue === "missing"
                  ? MISSING_MEDIA.document.body
                  : confirm.issue === "harmful"
                    ? `${confirm.name} could harm your device. Only open files from people you trust.`
                    : confirm.issue === "unsupported"
                      ? `${confirm.name} can't be opened on WhatsApp. You can download it and open it with another app.`
                      : "This document has changed since you tried to send it. Please try again."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button
                variant={
                  confirm.issue === "harmful" || confirm.issue === "unsupported"
                    ? "outline"
                    : "filled"
                }
              >
                {confirm.issue === "harmful" || confirm.issue === "unsupported"
                  ? "Cancel"
                  : "OK"}
              </Button>
            </DialogClose>
            {confirm.issue === "harmful" && (
              <Button
                variant="destructive"
                onClick={() => {
                  toast(`Opening ${confirm.name}`)
                  setConfirm(null)
                }}
              >
                Open file
              </Button>
            )}
            {confirm.issue === "unsupported" && (
              <Button
                onClick={() => {
                  toast(`Downloading ${confirm.name}`)
                  setConfirm(null)
                }}
              >
                Download
              </Button>
            )}
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "historyBundle" && (
        <>
          <DialogHeader>
            <DialogTitle>Message history</DialogTitle>
            <DialogDescription>No message history to view</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "multiVcardError" && (
        <>
          <DialogHeader>
            <DialogTitle>Contacts</DialogTitle>
            <DialogDescription>
              Couldn&apos;t load contact information. Please try again later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "webSearch" && (
        <>
          <DialogHeader>
            <DialogTitle>Search web</DialogTitle>
            <DialogDescription>
              Would you like to search this on the web? This will upload the
              message to Google.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                if (!navigator.onLine)
                  toast.error(
                    "Couldn't search the web. Check your computer's internet connection and try again."
                  )
                else
                  window.open(
                    `https://www.google.com/search?q=${encodeURIComponent(confirm.text)}`,
                    "_blank",
                    "noopener,noreferrer"
                  )
                setConfirm(null)
              }}
            >
              Search web
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "eventLink" && (
        <>
          <DialogHeader>
            <DialogTitle>
              {confirm.state === "loading"
                ? "Loading event…"
                : "Event not available"}
            </DialogTitle>
            <DialogDescription>
              {confirm.state === "loading"
                ? "Just a moment."
                : confirm.state === "gone"
                  ? "This event may have been deleted or is no longer available."
                  : "Something went wrong. Please try again."}
            </DialogDescription>
          </DialogHeader>
          {confirm.state === "loading" ? (
            <div className="flex justify-center py-2">
              <Spinner size={28} />
            </div>
          ) : (
            <DialogFooter>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          )}
        </>
      )}
    </>
  )
}
