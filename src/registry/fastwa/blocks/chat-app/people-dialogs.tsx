"use client"

import { IcCall } from "@/registry/fastwa/icons/ic-call"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import { Input } from "@/registry/fastwa/ui/input"
import { Switch } from "@/registry/fastwa/ui/switch"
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
import { initials, now } from "./data"
import { ContactSelect } from "./pickers"
import { useChat } from "./use-chat"

export function PeopleDialogs() {
  const {
    contactsOpen,
    setContactsOpen,
    chats,
    send,
    tagDraft,
    setTagDraft,
    memberTag,
    setMemberTag,
    newGroup,
    setNewGroup,
    setChats,
    setActiveId,
    setNewChat,
    historyAdd,
    setHistoryAdd,
    vcard,
    setVcard,
  } = useChat()
  return (
    <>
      {/* Attach > Contact */}
      <Dialog open={contactsOpen} onOpenChange={setContactsOpen}>
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0" size="md">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Send contacts</DialogTitle>
          </DialogHeader>
          <ContactSelect
            className="min-h-0 flex-1"
            groupByLetter={false}
            title="Contacts on WhatsApp"
            searchPlaceholder="Search contacts"
            confirmLabel="Send selected contacts"
            renderEmpty={() => (
              <p className="p-8 text-center text-sm text-muted-foreground">
                No contacts found
              </p>
            )}
            contacts={chats
              .filter((c) => !c.group)
              .map((c) => ({
                id: c.id,
                name: c.name,
                subtitle:
                  c.id === "7" ? "Inactive" : "Hey there! I am using Fastwa.",
                avatar: (
                  <Avatar size="md">
                    <AvatarFallback color={getAvatarColor(c.name)}>
                      {initials(c.name)}
                    </AvatarFallback>
                  </Avatar>
                ),
              }))}
            onConfirm={(ids) => {
              for (const id of ids)
                send({
                  kind: "contact",
                  name: chats.find((c) => c.id === id)!.name,
                })
              setContactsOpen(false)
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Member label, with its preview */}
      <Dialog
        open={tagDraft !== null}
        onOpenChange={(o) => !o && setTagDraft(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {memberTag ? "Edit member tag" : "Add member tag"}
            </DialogTitle>
            <DialogDescription>
              Your member tag will appear under your name and is visible to
              everyone in the group.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-xl bg-wa-chat-wallpaper p-4">
            <div className="w-fit max-w-full rounded-lg rounded-tl-none bg-wa-bubble-incoming px-2.5 py-1.5 shadow-wa-bubble">
              <span className="block text-[13px] font-medium text-primary">
                Me <span className="text-muted-foreground">(You)</span>
              </span>
              <span className="block text-xs text-muted-foreground">
                {tagDraft?.trim() || "Member tag appears here"}
              </span>
              <span className="block text-sm">Hi, everyone!</span>
            </div>
          </div>
          <Input
            aria-label="Member tag"
            maxLength={30}
            value={tagDraft ?? ""}
            onChange={(e) => setTagDraft(e.target.value)}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setMemberTag(tagDraft?.trim() ?? "")
                setTagDraft(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New group: members, then the name */}
      <Dialog
        open={newGroup?.step === "pick"}
        onOpenChange={(o) => !o && setNewGroup(null)}
      >
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0" size="md">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Add group members</DialogTitle>
          </DialogHeader>
          <ContactSelect
            className="min-h-0 flex-1"
            searchPlaceholder="Search name or number"
            contacts={chats
              .filter((c) => !c.group)
              .map((c) => ({
                id: c.id,
                name: c.name,
                avatar: (
                  <Avatar size="md">
                    <AvatarFallback color={getAvatarColor(c.name)}>
                      {initials(c.name)}
                    </AvatarFallback>
                  </Avatar>
                ),
              }))}
            onConfirm={(ids) => setNewGroup({ step: "name", ids, name: "" })}
          />
        </DialogContent>
      </Dialog>
      <Dialog
        open={newGroup?.step === "name"}
        onOpenChange={(o) => !o && setNewGroup(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Name your group</DialogTitle>
            <DialogDescription>
              {newGroup?.ids.length === 1
                ? "1 member"
                : `${newGroup ? newGroup.ids.length : 0} members`}
            </DialogDescription>
          </DialogHeader>
          <Input
            aria-label="Group name"
            placeholder="Group name (optional)"
            maxLength={100}
            value={newGroup?.name ?? ""}
            onChange={(e) =>
              setNewGroup((g) => g && { ...g, name: e.target.value })
            }
          />
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setNewGroup((g) => g && { ...g, step: "pick" })}
            >
              Back
            </Button>
            <Button
              onClick={() => {
                if (!newGroup) return
                const id = `g${chats.length + 1}`
                const members = newGroup.ids.map(
                  (x) => chats.find((c) => c.id === x)?.name.split(" ")[0] ?? x
                )
                setChats((cs) => [
                  {
                    id,
                    name: newGroup.name.trim() || members.join(", "),
                    group: true,
                    time: now(),
                    preview: "You created this group",
                  },
                  ...cs,
                ])
                setActiveId(id)
                setNewGroup(null)
                setNewChat(false)
              }}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={historyAdd !== null}
        onOpenChange={(o) => !o && setHistoryAdd(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Send recent messages to new members?</DialogTitle>
            <DialogDescription>
              New members can see messages from before they joined. All
              available pinned messages will be included.
            </DialogDescription>
          </DialogHeader>
          <label className="flex cursor-pointer items-center justify-between gap-3 text-[15px]">
            <span>
              Message history:{" "}
              <span className="text-muted-foreground">100 recent messages</span>
            </span>
            <Switch
              checked={historyAdd?.send ?? false}
              onCheckedChange={(v) => setHistoryAdd({ send: v })}
            />
          </label>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setHistoryAdd(null)
                toast("Members added")
              }}
            >
              Not now
            </Button>
            <Button
              onClick={() => {
                toast(
                  historyAdd?.send
                    ? "Members added with 100 recent messages"
                    : "Members added"
                )
                setHistoryAdd(null)
              }}
            >
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={vcard !== null} onOpenChange={(o) => !o && setVcard(null)}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {vcard?.choose ? "Choose a phone number" : vcard?.name}
            </DialogTitle>
          </DialogHeader>
          {vcard?.choose ? (
            <List>
              {["+55 11 98123-4567", "+55 21 99876-5432"].map((n, i) => (
                <ListItem
                  key={n}
                  onClick={() => {
                    toast(`Starting chat with ${n}`)
                    setVcard(null)
                  }}
                >
                  <ListItemIcon>
                    <IcCall />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>{n}</ListItemTitle>
                    <ListItemDescription>
                      {i ? "Work" : "Mobile"}
                    </ListItemDescription>
                  </ListItemContent>
                </ListItem>
              ))}
            </List>
          ) : (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Mobile</dt>
              <dd>+55 11 98123-4567</dd>
              <dt className="text-muted-foreground">Work</dt>
              <dd>+55 21 99876-5432</dd>
              <dt className="text-muted-foreground">Nickname</dt>
              <dd>Ju</dd>
              <dt className="text-muted-foreground">Birthday</dt>
              <dd>14/08</dd>
            </dl>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
