"use client"

import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"
import { Input } from "@/registry/fastwa/ui/input"
import {
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
} from "@/registry/fastwa/ui/side-panel"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { toast } from "@/registry/fastwa/ui/toast"
import {
  ContactPhoneNumberFields,
  UnknownContactSection,
  COUNTRIES,
  type PhoneLookup,
} from "@/registry/fastwa/ui/contact-picker"
import { initials, previewOf } from "./data"
import { ContactSelect } from "./pickers"
import { useChat } from "./use-chat"

/** Starred messages */
export function StarredDrawer() {
  const {
    starredOpen,
    newChat,
    setStarredOpen,
    messages,
    setUnstarAll,
    unstarAll,
    setMessages,
  } = useChat()
  return (
    <>
      {starredOpen && !newChat && (
        <SidePanel
          side="left"
          className="w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%]"
        >
          <SidePanelHeader
            title="Starred messages"
            variant="back"
            onClose={() => setStarredOpen(false)}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="More options"
                  className="ml-auto"
                >
                  <IcMoreVert />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  disabled={!messages.some((m) => m.starred)}
                  onSelect={() => setUnstarAll(true)}
                >
                  Unstar all
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidePanelHeader>
          <SidePanelBody>
            {messages.some((m) => m.starred) ? (
              <List>
                {messages
                  .filter((m) => m.starred)
                  .map((m) => (
                    <ListItem
                      key={m.id}
                      onClick={() =>
                        document.getElementById(`msg-${m.id}`)?.scrollIntoView({
                          block: "center",
                          behavior: "smooth",
                        })
                      }
                    >
                      <Avatar size="md">
                        <AvatarFallback color={getAvatarColor(m.from)}>
                          {initials(m.from === "me" ? "Me" : m.from)}
                        </AvatarFallback>
                      </Avatar>
                      <ListItemContent>
                        <ListItemTitle>
                          {m.from === "me" ? "You" : m.from}
                        </ListItemTitle>
                        <ListItemDescription className="line-clamp-2">
                          {previewOf(m)}
                        </ListItemDescription>
                      </ListItemContent>
                      <ListItemTrailing className="self-start text-xs">
                        {m.time}
                      </ListItemTrailing>
                    </ListItem>
                  ))}
              </List>
            ) : (
              <p className="px-8 py-16 text-center text-sm text-muted-foreground">
                No starred messages. Open the menu on any message and select
                Star to find it here later.
              </p>
            )}
          </SidePanelBody>
        </SidePanel>
      )}
      <Dialog open={unstarAll} onOpenChange={setUnstarAll}>
        <DialogContent size="md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Unstar all messages?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="borderless">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setMessages((ms) => ms.map((m) => ({ ...m, starred: false })))
                setUnstarAll(false)
              }}
            >
              Unstar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export function NewContactDrawer() {
  const {
    newChat,
    newContact,
    setNewContact,
    setNewChat,
    setActiveId,
    setConfirm,
  } = useChat()
  return (
    newChat &&
    newContact &&
    (() => {
      const country = COUNTRIES.find((c) => c.code === newContact.country)!
      const digits = newContact.phone.replace(/\D/g, "")
      // Demo lookup: numbers ending in 1234 are saved, in 0 are not on WhatsApp.
      const lookup: PhoneLookup | undefined = !digits
        ? undefined
        : digits.length !== country.length
          ? "invalid"
          : digits.endsWith("1234")
            ? "in-contacts"
            : digits.endsWith("0")
              ? "not-on-whatsapp"
              : "on-whatsapp"
      const set = (p: Partial<NonNullable<typeof newContact>>) =>
        setNewContact((x) => x && { ...x, ...p })
      return (
        <div className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col">
          <SidePanel side="left">
            <SidePanelHeader
              title="New contact"
              variant="back"
              onClose={() => setNewContact(null)}
            />
            <SidePanelBody className="gap-6 px-6 py-4">
              <Input
                aria-label="First name"
                placeholder="First name"
                value={newContact.first}
                onChange={(e) => set({ first: e.target.value })}
              />
              <Input
                aria-label="Last name"
                placeholder="Last name"
                value={newContact.last}
                onChange={(e) => set({ last: e.target.value })}
              />
              <ContactPhoneNumberFields
                country={newContact.country}
                onCountryChange={(code) => set({ country: code })}
                value={newContact.phone}
                onValueChange={(v) => set({ phone: v })}
                lookup={lookup}
                onViewContact={() => {
                  setNewContact(null)
                  setNewChat(false)
                  setActiveId("2")
                }}
                onInvite={() =>
                  setConfirm({
                    kind: "invite",
                    number: `${country.dial} ${newContact.phone}`,
                  })
                }
              />
              {newContact.username ? (
                <Input aria-label="Username" placeholder="@username" />
              ) : (
                <Button
                  variant="ghost"
                  className="self-start"
                  onClick={() => set({ username: true })}
                >
                  <IcAdd /> Add username
                </Button>
              )}
              <Button
                className="self-center"
                disabled={
                  !newContact.first.trim() || lookup === "invalid" || !digits
                }
                onClick={() => {
                  // Demo: numbers ending in 0000 fail.
                  if (digits.endsWith("0000"))
                    return setConfirm({ kind: "saveFailed" })
                  toast(`${newContact.first} saved`)
                  setNewContact(null)
                }}
              >
                Save
              </Button>
            </SidePanelBody>
          </SidePanel>
        </div>
      )
    })()
  )
}

export function NewChatDrawer() {
  const {
    newChat,
    newContact,
    setNewChat,
    chats,
    setNewGroup,
    setNewContact,
    setConfirm,
    setActiveId,
  } = useChat()
  return (
    newChat &&
    !newContact && (
      <div className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col">
        <SidePanel side="left">
          <SidePanelHeader
            title="New chat"
            variant="back"
            onClose={() => setNewChat(false)}
          />
          <ContactSelect
            multiple={false}
            contacts={chats
              .filter((c) => !c.group)
              .map((c) => ({
                id: c.id,
                name: c.name,
                subtitle: "Hey there! I am using Fastwa.",
                avatar: (
                  <Avatar size="md">
                    <AvatarFallback color={getAvatarColor(c.name)}>
                      {initials(c.name)}
                    </AvatarFallback>
                  </Avatar>
                ),
              }))}
            header={
              <List>
                <ListItem
                  onClick={() =>
                    setNewGroup({ step: "pick", ids: [], name: "" })
                  }
                >
                  <ListItemIcon variant="primary">
                    <IcGroup />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>New group</ListItemTitle>
                  </ListItemContent>
                </ListItem>
                <ListItem
                  onClick={() =>
                    setNewContact({
                      first: "",
                      last: "",
                      country: "BR",
                      phone: "",
                      username: false,
                    })
                  }
                >
                  <ListItemIcon variant="primary">
                    <IcPersonAdd />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>New contact</ListItemTitle>
                  </ListItemContent>
                </ListItem>
                <ListItem
                  onClick={() => setConfirm({ kind: "smsInvite", count: 3 })}
                >
                  <ListItemIcon variant="primary">
                    <IcSendFilled />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Invite friends</ListItemTitle>
                  </ListItemContent>
                </ListItem>
              </List>
            }
            renderEmpty={(q) =>
              q.replace(/\D/g, "").length >= 8 ? (
                <UnknownContactSection
                  number={q}
                  blocked={chats.some((c) => c.blocked && c.name === q)}
                  onClick={() => toast(`Starting chat with ${q}`)}
                />
              ) : undefined
            }
            onPick={(c) => {
              setActiveId(c.id)
              setNewChat(false)
            }}
          />
        </SidePanel>
      </div>
    )
  )
}
