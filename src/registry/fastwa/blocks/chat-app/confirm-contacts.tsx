"use client"

import { IcLanguage } from "@/registry/fastwa/icons/ic-language"
import { IcPerson } from "@/registry/fastwa/icons/ic-person"
import { IcVerifiedFilled } from "@/registry/fastwa/icons/ic-verified-filled"
import { Button } from "@/registry/fastwa/ui/button"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import { COPY_LINK_TOAST } from "@/registry/fastwa/ui/message-attachments"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { toast } from "@/registry/fastwa/ui/toast"
import { useChat } from "./use-chat"

export function ConfirmContacts() {
  const { confirm, reportToo, setReportToo, updateChat, setConfirm, active } =
    useChat()
  return (
    <>
      {confirm?.kind === "block" && (
        <>
          <DialogHeader>
            <DialogTitle>Block {confirm.chat.name}?</DialogTitle>
            <DialogDescription>
              This person won&apos;t be able to message or call you. They
              won&apos;t know you blocked or reported them.
            </DialogDescription>
          </DialogHeader>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <Checkbox
              checked={reportToo}
              onCheckedChange={(v) => setReportToo(!!v)}
            />
            <span>
              Report to WhatsApp
              {reportToo && (
                <span className="block text-muted-foreground">
                  The last 5 messages from this user will be sent to WhatsApp.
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
                updateChat(confirm.chat.id, { blocked: true })
                toast(`${confirm.chat.name} blocked`)
                setConfirm(null)
              }}
            >
              Block
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "verified" && (
        <>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <IcVerifiedFilled className="size-5 text-primary" /> {active.name}
            </DialogTitle>
            <DialogDescription>
              WhatsApp&apos;s parent company Meta has verified this account
              based on their activity and information or documents they provide.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => toast("Learn more about verified accounts")}
            >
              Learn more about verified accounts
            </Button>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "psaBlock" && (
        <>
          <DialogHeader>
            <DialogTitle>Block {active.name}?</DialogTitle>
            <DialogDescription>
              WhatsApp won&apos;t be able to send you messages about new
              features or tips from this account.
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            You may still receive messages with important information about your
            account or WhatsApp services.
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                updateChat(active.id, { blocked: true })
                setConfirm(null)
              }}
            >
              Block
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "capiAbout" && (
        <>
          <DialogHeader>
            <DialogTitle>About your messages with this group</DialogTitle>
            <DialogDescription>
              This group is managed by a business. The business may use another
              company to help manage messages in this group.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "smsInvite" && (
        <>
          <DialogHeader>
            <DialogTitle>Send SMS invites?</DialogTitle>
            <DialogDescription>
              {confirm.count} contacts will get an SMS with a link to download
              WhatsApp. Carrier rates may apply.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => setConfirm({ kind: "inviteFailed", number: "" })}
            >
              Invite via SMS
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "unknownSafety" && (
        <>
          <DialogHeader>
            <DialogTitle>Staying safe in chats</DialogTitle>
            <DialogDescription>
              When receiving messages from an unknown sender, you can take any
              of these actions. They won&apos;t be notified if you do.
            </DialogDescription>
          </DialogHeader>
          <List>
            <ListItem>
              <ListItemIcon>
                <IcPerson />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>Profile name and photo</ListItemTitle>
                <ListItemDescription>
                  Names and photos set by the sender. WhatsApp doesn&apos;t
                  verify this information.
                </ListItemDescription>
              </ListItemContent>
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <IcLanguage />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>+55 11 90000-0000</ListItemTitle>
                <ListItemDescription>
                  Make sure that the country code of the number looks familiar.
                </ListItemDescription>
              </ListItemContent>
            </ListItem>
          </List>
          <DialogFooter>
            <Button
              variant="destructive-tonal"
              onClick={() => setConfirm({ kind: "report", chat: active })}
            >
              Report contact
            </Button>
            <Button
              variant="destructive"
              onClick={() => setConfirm({ kind: "block", chat: active })}
            >
              Block
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "sharePhone" && (
        <>
          <DialogHeader>
            <DialogTitle>
              {confirm.chat.id === "7"
                ? "Share phone number?"
                : "Phone number privacy"}
            </DialogTitle>
            <DialogDescription>
              {confirm.chat.id === "7"
                ? "Your phone number isn't shared in this chat. If you share it, this contact can see and save your number."
                : "Your phone number is shared in this chat."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">
                {confirm.chat.id === "7" ? "Cancel" : "OK"}
              </Button>
            </DialogClose>
            {confirm.chat.id === "7" && (
              <Button
                onClick={() => {
                  toast("Phone number shared")
                  setConfirm(null)
                }}
              >
                Share number
              </Button>
            )}
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "deleteContact" && (
        <>
          <DialogHeader>
            <DialogTitle>Delete contact?</DialogTitle>
            <DialogDescription>
              This contact will be deleted from WhatsApp and your phone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel, keep contact</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                toast(`${confirm.chat.name} deleted`)
                setConfirm(null)
              }}
            >
              Delete contact
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "report" && (
        <>
          <DialogHeader>
            <DialogTitle>
              {confirm.chat.group
                ? "Report this group to WhatsApp?"
                : `Report ${confirm.chat.name}?`}
            </DialogTitle>
            <DialogDescription>
              {confirm.chat.group
                ? "The last 5 messages in this group will be forwarded to WhatsApp. No one in this group will be notified."
                : "The last 5 messages from this contact will be forwarded to WhatsApp. This contact will not be notified."}
            </DialogDescription>
          </DialogHeader>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <Checkbox
              checked={reportToo}
              onCheckedChange={(v) => setReportToo(!!v)}
            />
            <span>
              {confirm.chat.group ? "Exit group" : "Block contact"}
              {reportToo && !confirm.chat.group && (
                <span className="block text-muted-foreground">
                  If you report and block, this person won&apos;t be able to
                  message or call you.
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
                if (reportToo && !confirm.chat.group)
                  updateChat(confirm.chat.id, { blocked: true })
                toast("Thank you for reporting", {
                  description:
                    "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone.",
                })
                setConfirm(null)
              }}
            >
              {reportToo && !confirm.chat.group ? "Report and block" : "Report"}
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "saveFailed" && (
        <>
          <DialogHeader>
            <DialogTitle>Couldn&apos;t save contact</DialogTitle>
            <DialogDescription>
              Couldn&apos;t save contact. Try again later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "invite" && (
        <>
          <DialogHeader>
            <DialogTitle>Invite to WhatsApp</DialogTitle>
            <DialogDescription>
              This contact isn&apos;t on WhatsApp. We&apos;ll send an invite for
              you.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {/* The web client can't send SMS: the send fails. */}
            <Button
              onClick={() =>
                setConfirm({ kind: "inviteFailed", number: confirm.number })
              }
            >
              Send invite
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "inviteFailed" && (
        <>
          <DialogHeader>
            <DialogTitle>Invite not sent</DialogTitle>
            <DialogDescription>
              The invite couldn&apos;t be sent. Try inviting from WhatsApp on
              your phone, or copy the link below to send it a different way.
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm">
            Copy invite link:{" "}
            <span className="text-wa-link">https://wa.me/invite</span>
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                navigator.clipboard?.writeText("https://wa.me/invite").then(
                  () => toast(COPY_LINK_TOAST.ok),
                  () => toast.error(COPY_LINK_TOAST.error)
                )
                setConfirm(null)
              }}
            >
              Copy link
            </Button>
          </DialogFooter>
        </>
      )}
    </>
  )
}
