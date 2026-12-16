"use client"

import { IcFlag } from "@/registry/fastwa/icons/ic-flag"
import { IcLogout } from "@/registry/fastwa/icons/ic-logout"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import { Button } from "@/registry/fastwa/ui/button"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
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

export function ConfirmGroups() {
  const { confirm, setConfirm, setPanel, reportToo, setReportToo, setChats } =
    useChat()
  return (
    <>
      {confirm?.kind === "resetLink" && (
        <>
          <DialogHeader>
            <DialogTitle>Reset link?</DialogTitle>
            <DialogDescription>
              People won&apos;t be able to use the current group link to join
              this group.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                toast("Group link reset")
                setConfirm({ kind: "removeLinkMembers" })
              }}
            >
              Reset link
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "removeLinkMembers" && (
        <>
          <DialogHeader>
            <DialogTitle>Remove members</DialogTitle>
            <DialogDescription>
              These members joined using a group link.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col">
            {["Bruno Reis", "Júlia Prado"].map((n) => (
              <label
                key={n}
                className="flex h-12 cursor-pointer items-center gap-3"
              >
                <Checkbox defaultChecked />
                {n}
              </label>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Not now</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                toast("Members removed")
                setConfirm(null)
              }}
            >
              Remove
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "membersRemoved" && (
        <>
          <DialogHeader>
            <DialogTitle>Members removed</DialogTitle>
            <DialogDescription>
              All members who joined using a group link were removed by an
              admin.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setConfirm(null)
                setPanel("permissions")
              }}
            >
              Manage link permissions
            </Button>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "safety" && (
        <>
          <DialogHeader>
            <DialogTitle>Safety tools</DialogTitle>
            <DialogDescription>
              Here&apos;s what you can do to stay safe in group chats.
            </DialogDescription>
          </DialogHeader>
          <List>
            <ListItem>
              <ListItemIcon>
                <IcFlag />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>Report messages in a group</ListItemTitle>
                <ListItemDescription>
                  Click on a message to report it. Nobody in the group will be
                  notified.
                </ListItemDescription>
              </ListItemContent>
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <IcThumbDown />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>Report group</ListItemTitle>
                <ListItemDescription>
                  Go to group chat info to report the group. Nobody in the group
                  will know if you do.
                </ListItemDescription>
              </ListItemContent>
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <IcLogout />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>Exit group</ListItemTitle>
                <ListItemDescription>
                  Leave the group and stop receiving its messages.
                </ListItemDescription>
              </ListItemContent>
            </ListItem>
          </List>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setConfirm(null)
                setPanel("info")
              }}
            >
              Report group
            </Button>
            <DialogClose asChild>
              <Button>Back to chat</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "suspended" && (
        <>
          <DialogHeader>
            <DialogTitle>This group is no longer available</DialogTitle>
            <DialogDescription>
              No messaging, adding members, downloading or forwarding media.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() =>
                toast(
                  "This group was suspended for violating WhatsApp's Terms of Service."
                )
              }
            >
              Why am I seeing this?
            </Button>
            <DialogClose asChild>
              <Button>See group</Button>
            </DialogClose>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "exit" && (
        <>
          <DialogHeader>
            <DialogTitle>Exit group: “{confirm.chat.name}”?</DialogTitle>
            <DialogDescription>
              Only admins are notified when you leave a group.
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
                  The last 5 messages in this chat will be sent to WhatsApp. No
                  one in the group will know about this report.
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
              onClick={() =>
                setConfirm({ kind: "deleteGroup", chat: confirm.chat })
              }
            >
              {reportToo ? "Report and exit" : "Exit and delete for me"}
            </Button>
          </DialogFooter>
        </>
      )}
      {confirm?.kind === "deleteGroup" && (
        <>
          <DialogHeader>
            <DialogTitle>Delete “{confirm.chat.name}” group?</DialogTitle>
            <DialogDescription>
              Deleting this group will not delete any downloaded content from
              your device.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirm.chat.call) {
                  // Leaving fails while you are in the group's ongoing call.
                  toast.error("Couldn't leave group. Please try again.")
                  return setConfirm(null)
                }
                setChats((cs) => cs.filter((c) => c.id !== confirm.chat.id))
                setConfirm(null)
              }}
            >
              Delete group for me
            </Button>
          </DialogFooter>
        </>
      )}
    </>
  )
}
