"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcAccountCircleOff } from "@/registry/fastwa/icons/ic-account-circle-off"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcAlternateEmail } from "@/registry/fastwa/icons/ic-alternate-email"
import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"
import { IcLabel } from "@/registry/fastwa/icons/ic-label"
import { IcLink } from "@/registry/fastwa/icons/ic-link"
import { IcMood } from "@/registry/fastwa/icons/ic-mood"
import { IcNotificationsOff } from "@/registry/fastwa/icons/ic-notifications-off"
import { IcPerson } from "@/registry/fastwa/icons/ic-person"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcShieldVerified } from "@/registry/fastwa/icons/ic-shield-verified"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import { IcTune } from "@/registry/fastwa/icons/ic-tune"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  ChatThemePreviewChip,
  DEFAULT_CHAT_THEME,
} from "@/registry/fastwa/ui/chat-theme"
import { ActionTile } from "@/registry/fastwa/ui/action-tile"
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
  SidePanelProfile,
  SidePanelSection,
} from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"
import { toast } from "@/registry/fastwa/ui/toast"
import { initials } from "./data"
import { useChat } from "./use-chat"

export function EditContact() {
  const { panel, editContact, setEditContact, updateChat, active } = useChat()
  return (
    panel === "info" &&
    editContact && (
      <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
        <SidePanel>
          <SidePanelHeader
            title="Edit contact"
            variant="back"
            onClose={() => setEditContact(null)}
          />
          <SidePanelBody className="gap-5 px-6 py-4">
            <Input
              aria-label="Name"
              value={editContact.name}
              onChange={(e) =>
                setEditContact({ ...editContact, name: e.target.value })
              }
            />
            {editContact.phone ? (
              <div className="flex items-center gap-2">
                <Input
                  aria-label="Phone"
                  value={editContact.phone}
                  onChange={(e) =>
                    setEditContact({ ...editContact, phone: e.target.value })
                  }
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Remove phone number"
                  onClick={() => setEditContact({ ...editContact, phone: "" })}
                >
                  <IcClose />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                className="self-start"
                onClick={() =>
                  setEditContact({ ...editContact, phone: "+55 " })
                }
              >
                <IcAdd /> Add phone number
              </Button>
            )}
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="flex flex-col">
                <span className="text-[15px]">Sync contact to phone</span>
                <span className="text-sm text-muted-foreground">
                  This contact will be added to your phone&apos;s address book.
                </span>
              </span>
              <Switch
                checked={editContact.sync}
                onCheckedChange={(v) =>
                  setEditContact({ ...editContact, sync: v })
                }
              />
            </label>
            <Button
              className="self-center"
              disabled={!editContact.name.trim()}
              onClick={() => {
                updateChat(active.id, { name: editContact.name.trim() })
                setEditContact(null)
                toast("Contact updated")
              }}
            >
              Save
            </Button>
            <Button
              variant="destructive-tonal"
              className="self-center"
              onClick={() => {
                // Demo: Fastwa Support can't be deleted from here.
                if (active.id === "4")
                  return toast.error(
                    "Couldn't delete contact. Try again later."
                  )
                setEditContact(null)
                toast("Contact deleted")
              }}
            >
              Delete contact
            </Button>
          </SidePanelBody>
        </SidePanel>
      </div>
    )
  )
}

export function ContactInfo() {
  const {
    panel,
    editContact,
    active,
    setPanel,
    editingSubject,
    updateChat,
    setEditingSubject,
    setConfirm,
    setEditContact,
    setNewChat,
    setStarredOpen,
    setLimitSharing,
    limitSharing,
    setTagDraft,
    memberTag,
    themes,
    setUnmuteAsk,
    setE2eOpen,
  } = useChat()
  return (
    panel === "info" &&
    !editContact && (
      <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
        <SidePanel>
          <SidePanelHeader
            title={active.group ? "Group info" : "Contact info"}
            onClose={() => setPanel(null)}
          />
          <SidePanelBody>
            <SidePanelSection>
              <SidePanelProfile
                avatar={
                  <Avatar
                    size="xl"
                    className="relative size-[160px]"
                    aria-label={
                      active.id === "2"
                        ? "Profile picture, text status emoji set"
                        : "Profile picture"
                    }
                  >
                    <AvatarFallback color={getAvatarColor(active.name)}>
                      {active.group ? <IcGroupFilled /> : initials(active.name)}
                    </AvatarFallback>
                    {active.id === "2" && (
                      <span
                        aria-hidden
                        className="absolute right-1 bottom-1 flex size-10 items-center justify-center rounded-full bg-background text-xl shadow-wa-bubble"
                      >
                        🗓️
                      </span>
                    )}
                  </Avatar>
                }
                title={
                  active.group && editingSubject !== null ? (
                    <form
                      className="flex flex-col items-center gap-1"
                      onSubmit={(e) => {
                        e.preventDefault()
                        if (!editingSubject.trim()) return
                        updateChat(active.id, { name: editingSubject.trim() })
                        setEditingSubject(null)
                      }}
                    >
                      <Input
                        aria-label="group subject"
                        autoFocus
                        maxLength={100}
                        value={editingSubject}
                        onChange={(e) => setEditingSubject(e.target.value)}
                        className="text-center text-xl"
                      />
                      {!editingSubject.trim() && (
                        <span role="alert" className="text-sm text-destructive">
                          Group subject can&apos;t be empty
                        </span>
                      )}
                    </form>
                  ) : active.group ? (
                    <button
                      type="button"
                      className="cursor-pointer hover:underline"
                      onClick={() => setEditingSubject(active.name)}
                    >
                      {active.name || "Unknown subject"}
                    </button>
                  ) : (
                    active.name
                  )
                }
                subtitle={
                  active.group ? (
                    <>
                      Group · 3 members
                      <span className="block text-sm">
                        Created by you, 12/03/2025
                      </span>
                    </>
                  ) : (
                    <>
                      +55 11 90000-0000
                      <button
                        type="button"
                        onClick={() =>
                          setConfirm({ kind: "sharePhone", chat: active })
                        }
                        className="mx-auto mt-1 flex cursor-pointer items-center gap-1 text-xs hover:underline"
                      >
                        <IcCall className="size-3.5" />
                        {active.id === "7"
                          ? "This chat has added privacy for your phone number. Click to learn more."
                          : "Your phone number is visible in this chat. Click to learn more."}
                      </button>
                    </>
                  )
                }
              >
                <ActionTile variant="outline" icon={<IcCall />} label="Voice" />
                <ActionTile
                  variant="outline"
                  icon={<IcVideocam />}
                  label="Video"
                />
                <ActionTile
                  variant="outline"
                  icon={<IcSearch />}
                  label="Search"
                  onClick={() => setPanel("search")}
                />
                {!active.group && (
                  <ActionTile
                    variant="outline"
                    icon={<IcEdit />}
                    label="Edit"
                    onClick={() =>
                      setEditContact({
                        name: active.name,
                        phone: "+55 11 90000-0000",
                        sync: true,
                      })
                    }
                  />
                )}
              </SidePanelProfile>
            </SidePanelSection>
            {active.id === "2" && (
              <SidePanelSection>
                <List>
                  <ListItem onClick={() => toast("Opening Instagram")}>
                    <ListItemIcon>
                      <IcAlternateEmail />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>@marina.costa</ListItemTitle>
                      <ListItemDescription>Instagram</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                  <ListItem onClick={() => toast("Opening Facebook")}>
                    <ListItemIcon>
                      <IcPerson />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>Marina Costa</ListItemTitle>
                      <ListItemDescription>Facebook</ListItemDescription>
                    </ListItemContent>
                  </ListItem>
                </List>
                <p className="px-6 pb-2 text-xs text-muted-foreground">
                  Facebook and Instagram usernames can only be edited from the
                  app on your phone.
                </p>
              </SidePanelSection>
            )}
            <SidePanelSection>
              <List>
                <ListItem onClick={() => setPanel("media")}>
                  <ListItemContent>
                    <ListItemTitle>Media, links and docs</ListItemTitle>
                  </ListItemContent>
                  <ListItemTrailing chevron>12</ListItemTrailing>
                </ListItem>
                <ListItem
                  onClick={() => {
                    setNewChat(false)
                    setStarredOpen(true)
                  }}
                >
                  <ListItemIcon>
                    <IcGrade />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Starred messages</ListItemTitle>
                  </ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
                <ListItem onClick={() => setLimitSharing((v) => !v)}>
                  <ListItemIcon>
                    <IcShieldVerified />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Advanced chat privacy</ListItemTitle>
                    <ListItemDescription>
                      {limitSharing ? "On" : "Off"}
                    </ListItemDescription>
                  </ListItemContent>
                </ListItem>
                {active.group && (
                  /* Invite link actions */
                  <>
                    <ListItem
                      onClick={() =>
                        navigator.share
                          ? navigator
                              .share({ url: "https://chat.whatsapp.com/demo" })
                              .catch(() => undefined)
                          : toast("Send link via WhatsApp")
                      }
                    >
                      <ListItemIcon>
                        <IcLink />
                      </ListItemIcon>
                      <ListItemContent>
                        <ListItemTitle>Send link via WhatsApp</ListItemTitle>
                      </ListItemContent>
                    </ListItem>
                    <ListItem onClick={() => setConfirm({ kind: "resetLink" })}>
                      <ListItemIcon>
                        <IcRefresh />
                      </ListItemIcon>
                      <ListItemContent>
                        <ListItemTitle>Reset link</ListItemTitle>
                      </ListItemContent>
                    </ListItem>
                  </>
                )}
                {active.id === "9" && (
                  <ListItem onClick={() => setConfirm({ kind: "capiAbout" })}>
                    <ListItemIcon>
                      <IcInfo />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>
                        About your messages with this group
                      </ListItemTitle>
                    </ListItemContent>
                  </ListItem>
                )}
                {active.group && (
                  <ListItem onClick={() => setPanel("permissions")}>
                    <ListItemIcon>
                      <IcTune />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>Group permissions</ListItemTitle>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                )}
                {active.group && (
                  <ListItem onClick={() => setTagDraft(memberTag)}>
                    <ListItemIcon>
                      <IcLabel />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>
                        {memberTag ? "Member tag" : "Add member tag"}
                      </ListItemTitle>
                      {memberTag && (
                        <ListItemDescription>{memberTag}</ListItemDescription>
                      )}
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                )}
                <ListItem onClick={() => setPanel("theme")}>
                  <ListItemIcon>
                    <ChatThemePreviewChip
                      color={(themes[active.id] ?? DEFAULT_CHAT_THEME).bubble}
                      className="size-6"
                    />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Chat theme</ListItemTitle>
                  </ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
                <ListItem interactive={false}>
                  <ListItemIcon>
                    <IcNotificationsOff />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Mute notifications</ListItemTitle>
                  </ListItemContent>
                  {/* Unmuting asks first */}
                  <Switch
                    checked={!!active.muted}
                    onCheckedChange={(v) =>
                      v
                        ? updateChat(active.id, { muted: true })
                        : setUnmuteAsk(true)
                    }
                  />
                </ListItem>
              </List>
            </SidePanelSection>
            <SidePanelSection>
              <div className="px-4 pb-2">
                <Alert
                  variant="info"
                  className="cursor-pointer"
                  onClick={() => setE2eOpen(true)}
                >
                  <IcMood />
                  <AlertContent>
                    <AlertTitle>Encryption</AlertTitle>
                    <AlertDescription>
                      Messages are end-to-end encrypted. Click to verify.
                    </AlertDescription>
                  </AlertContent>
                </Alert>
              </div>
            </SidePanelSection>
            <SidePanelSection>
              <List>
                {!active.group && active.id === "7" && (
                  <p className="px-6 py-3 text-sm text-muted-foreground">
                    No common groups
                  </p>
                )}
                {!active.group && (
                  <ListItem
                    destructive
                    onClick={() =>
                      setConfirm(
                        active.id === "4"
                          ? { kind: "psaBlock" }
                          : { kind: "block", chat: active }
                      )
                    }
                  >
                    <ListItemIcon>
                      <IcBlock />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>Block {active.name}</ListItemTitle>
                    </ListItemContent>
                  </ListItem>
                )}
                <ListItem
                  destructive
                  onClick={() => setConfirm({ kind: "report", chat: active })}
                >
                  <ListItemIcon>
                    <IcThumbDown />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Report {active.name}</ListItemTitle>
                    <ListItemDescription>
                      The last 5 messages will be forwarded
                    </ListItemDescription>
                  </ListItemContent>
                </ListItem>
                {!active.group && (
                  <ListItem
                    destructive
                    onClick={() =>
                      setConfirm({ kind: "deleteContact", chat: active })
                    }
                  >
                    <ListItemIcon>
                      <IcAccountCircleOff />
                    </ListItemIcon>
                    <ListItemContent>
                      <ListItemTitle>Delete contact</ListItemTitle>
                    </ListItemContent>
                  </ListItem>
                )}
                <ListItem
                  destructive
                  onClick={() =>
                    setConfirm({ kind: "deleteChat", chat: active })
                  }
                >
                  <ListItemIcon>
                    <IcDelete />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>
                      {active.group ? "Exit group" : "Delete chat"}
                    </ListItemTitle>
                  </ListItemContent>
                </ListItem>
              </List>
            </SidePanelSection>
          </SidePanelBody>
        </SidePanel>
      </div>
    )
  )
}
