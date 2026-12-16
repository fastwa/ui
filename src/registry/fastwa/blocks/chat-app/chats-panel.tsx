"use client"

import * as React from "react"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcArchive } from "@/registry/fastwa/icons/ic-archive"
import { IcArrowBack } from "@/registry/fastwa/icons/ic-arrow-back"
import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcDoNotDisturbOn } from "@/registry/fastwa/icons/ic-do-not-disturb-on"
import { IcExpandMore } from "@/registry/fastwa/icons/ic-expand-more"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcNotificationsOff } from "@/registry/fastwa/icons/ic-notifications-off"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"
import { IcRead } from "@/registry/fastwa/icons/ic-read"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSwitchAccount } from "@/registry/fastwa/icons/ic-switch-account"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { StatusImageRing } from "@/registry/fastwa/ui/status"
import { Badge } from "@/registry/fastwa/ui/badge"
import { Button } from "@/registry/fastwa/ui/button"
import {
  ChatList,
  ChatListItem,
  ChatListItemActions,
  ChatListItemCallAction,
  ChatListItemCallPreview,
  ChatListItemAvatar,
  ChatListItemBody,
  ChatListItemPreview,
  ChatListItemRow,
  ChatListItemTime,
  ChatListItemTitle,
} from "@/registry/fastwa/ui/chat-list"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import { MessageStatus } from "@/registry/fastwa/ui/message-status"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import { EmptyState } from "@/registry/fastwa/ui/empty-state"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { toast } from "@/registry/fastwa/ui/toast"
import { TypingText } from "@/registry/fastwa/ui/typing-indicator"
import { EmojiText } from "@/registry/fastwa/ui/emoji"
import { Butterbar } from "./butterbar"
import { type Chat, initials } from "./data"
import { useChat } from "./use-chat"

/** Directory lookup row while searching. */
export const ORG_DIRECTORY = [
  "Helena Duarte",
  "Igor Matos",
  "Marcos Vieira",
  "Paula Rocha",
]

export function OrgSearching({
  query,
  onOpen,
}: {
  query: string
  onOpen: (name: string) => void
}) {
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    const t = setTimeout(() => setDone(true), 800)
    return () => clearTimeout(t)
  }, [])
  if (!done)
    return (
      <p
        role="status"
        className="flex items-center gap-3 px-6 py-2 text-sm text-muted-foreground"
      >
        <Spinner size={16} /> Searching for organization members
      </p>
    )
  const hits = ORG_DIRECTORY.filter((n) =>
    n.toLowerCase().includes(query.toLowerCase())
  )
  if (!hits.length) return null
  return (
    <section aria-label="Organization members">
      <h3 className="px-6 pt-2 pb-1 text-sm text-wa-action-emphasized">
        Organization members
      </h3>
      {hits.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onOpen(n)}
          className="mx-3 flex h-14 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left hover:bg-wa-highlight"
        >
          <Avatar size="md">
            <AvatarFallback color={getAvatarColor(n)}>
              {initials(n)}
            </AvatarFallback>
          </Avatar>
          <span className="flex flex-col">
            <span>{n}</span>
            <span className="text-xs text-muted-foreground">
              Fastwa · Directory
            </span>
          </span>
        </button>
      ))}
    </section>
  )
}

export function ChatsPanel() {
  const {
    showLocked,
    setShowLocked,
    setLockedQuery,
    setCodeSetup,
    lockedQuery,
    showArchived,
    setShowArchived,
    chats,
    setLockCode,
    butter,
    setButter,
    notifBar,
    setNotifBar,
    callingBanner,
    setCallingBanner,
    listQuery,
    filter,
    visible,
    setFilter,
  } = useChat()
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      {showLocked ? (
        <div className="flex flex-col gap-2 px-4 pb-2">
          <div className="flex h-12 items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Back"
              onClick={() => {
                setShowLocked(false)
                setLockedQuery("")
              }}
            >
              <IcArrowBack />
            </Button>
            <span className="flex-1 text-base font-medium">Locked chats</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCodeSetup(true)}
            >
              Secret code
            </Button>
          </div>
          <SearchInput
            aria-label="Search locked chats"
            placeholder="Search locked chats"
            value={lockedQuery}
            onValueChange={setLockedQuery}
          />
        </div>
      ) : showArchived ? (
        <div className="flex h-12 items-center gap-4 px-4">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Back"
            onClick={() => setShowArchived(false)}
          >
            <IcArrowBack />
          </Button>
          <span className="text-base font-medium">Archived</span>
        </div>
      ) : (
        <>
          <button
            onClick={() => setShowArchived(true)}
            className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-6 rounded-xl px-6 text-base hover:bg-wa-highlight"
          >
            <IcArchive className="size-5 text-primary" />
            <span className="flex-1 text-left">Archived</span>
            <span
              aria-label="@ message"
              className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground"
            >
              @
            </span>
            <span className="text-xs font-medium text-primary">
              {chats.filter((c) => c.archived).length || 4}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setLockCode("")}
            className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-6 rounded-xl px-6 text-base hover:bg-wa-highlight"
          >
            <IcLock className="size-5 text-primary" />
            <span className="flex-1 text-left">Locked chats</span>
            {chats.some((c) => c.locked) && (
              <span className="text-xs font-medium text-primary">
                {chats.filter((c) => c.locked).length}
              </span>
            )}
          </button>
        </>
      )}
      {butter && !showLocked && (
        <Butterbar
          kind={butter}
          onDismiss={() => setButter(null)}
          onChange={setButter}
        />
      )}
      {notifBar && !butter && !showLocked && (
        <Alert
          variant="info"
          className="mx-3 my-2 w-auto"
          onDismiss={() => setNotifBar(false)}
        >
          <IcNotificationsOff />
          <AlertContent>
            <AlertTitle className="text-sm">
              Get message notifications
            </AlertTitle>
            <AlertDescription className="text-xs">
              Make sure you know when you have new messages.
            </AlertDescription>
            <button
              type="button"
              onClick={() => setNotifBar(false)}
              className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
            >
              Turn on
            </button>
          </AlertContent>
        </Alert>
      )}
      {!notifBar && callingBanner && (
        <Alert
          variant="accent"
          className="mx-3 my-2 w-auto"
          onDismiss={() => setCallingBanner(false)}
        >
          <IcCall />
          <AlertContent>
            <AlertTitle className="text-sm">
              Voice and video calling is now available
            </AlertTitle>
            <AlertDescription className="text-xs">
              Now you can make and join calls on WhatsApp Web.
            </AlertDescription>
            <button
              type="button"
              onClick={() => toast("Open the Calls tab")}
              className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
            >
              Go to Calls
            </button>
          </AlertContent>
        </Alert>
      )}
      <ChatList>
        {listQuery.trim() && (
          <OrgSearching
            key={listQuery}
            query={listQuery.trim()}
            onOpen={(n) => toast(`Starting chat with ${n}`)}
          />
        )}
        {filter === "favorites" && !showLocked && !showArchived && (
          <button
            type="button"
            onClick={() => toast("Choose chats to add to Favorites")}
            className="mx-3 flex h-12 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-4 rounded-xl px-4 text-left text-sm text-wa-action-emphasized hover:bg-wa-highlight"
          >
            <IcAdd className="size-5" /> Add favorite
          </button>
        )}
        {filter === "unread" &&
          !showLocked &&
          !showArchived &&
          visible.length > 0 && (
            /* Header while filtering */
            <p className="px-6 py-2 text-xs text-muted-foreground">
              Filtered by unread
            </p>
          )}
        {visible.length === 0 &&
          (showLocked ? (
            <EmptyState
              compact
              title={
                lockedQuery
                  ? "No locked chats found"
                  : "You have no locked chats"
              }
            />
          ) : showArchived ? (
            <EmptyState
              compact
              title="No archived chats"
              action={
                <Button
                  variant="borderless"
                  onClick={() => setShowArchived(false)}
                >
                  View all chats
                </Button>
              }
            />
          ) : (
            <EmptyState
              compact
              title="No results"
              action={
                <Button variant="borderless" onClick={() => setFilter("all")}>
                  Clear filter
                </Button>
              }
            />
          ))}
        {visible.map((chat) => (
          <ChatRow key={chat.id} chat={chat} />
        ))}
      </ChatList>
    </div>
  )
}

export function ChatRow({ chat }: { chat: Chat }) {
  const {
    activeId,
    selecting,
    setSelecting,
    setActiveId,
    setChatClosed,
    setMsgSelect,
    updateChat,
    setConfirm,
    chats,
    setPanel,
    setChats,
  } = useChat()
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <ChatListItem
          className="group/chat relative"
          active={chat.id === activeId}
          unread={!!chat.unread}
          aria-selected={selecting ? selecting.includes(chat.id) : undefined}
          onClick={() => {
            if (selecting)
              return setSelecting(
                selecting.includes(chat.id)
                  ? selecting.filter((x) => x !== chat.id)
                  : [...selecting, chat.id]
              )
            setActiveId(chat.id)
            setChatClosed(false)
            setMsgSelect(null)
            updateChat(chat.id, { unread: undefined })
            if (chat.preview === "This group is no longer available")
              setConfirm({ kind: "suspended", chat })
          }}
        >
          {selecting && (
            <span
              aria-hidden
              data-checked={selecting.includes(chat.id) || undefined}
              className="mr-1 flex size-[18px] shrink-0 items-center justify-center self-center rounded-[4px] border-2 border-muted-foreground text-primary-foreground data-checked:border-primary data-checked:bg-primary"
            >
              {selecting.includes(chat.id) && <IcCheck className="size-3.5" />}
            </span>
          )}
          <ChatListItemAvatar>
            {(() => {
              const avatar = (
                <Avatar size="md">
                  {chat.avatar && <AvatarImage src={chat.avatar} alt="" />}
                  <AvatarFallback color={getAvatarColor(chat.name)}>
                    {chat.group ? <IcGroupFilled /> : initials(chat.name)}
                  </AvatarFallback>
                </Avatar>
              )
              // Chat-list status ring keeps the 49px footprint: 41px photo + 4px ring inset.
              return chat.status ? (
                <StatusImageRing
                  total={chat.status.total}
                  seen={chat.status.seen}
                  size={41}
                  inset={4}
                >
                  {avatar}
                </StatusImageRing>
              ) : (
                avatar
              )
            })()}
          </ChatListItemAvatar>
          <ChatListItemBody>
            <ChatListItemRow>
              <ChatListItemTitle>{chat.name}</ChatListItemTitle>
              <ChatListItemTime>{chat.time}</ChatListItemTime>
            </ChatListItemRow>
            <ChatListItemRow>
              <ChatListItemPreview>
                {chat.typing ? (
                  <TypingText />
                ) : (
                  <>
                    {chat.previewStatus && (
                      <MessageStatus size="list" status={chat.previewStatus} />
                    )}
                    {chat.call?.kind === "join" ? (
                      <ChatListItemCallPreview text={chat.preview} />
                    ) : (
                      <span className="flex min-w-0 items-center gap-1 truncate">
                        {chat.scheduled && (
                          <IcSchedule className="size-4 shrink-0" />
                        )}
                        <EmojiText size={18}>{chat.preview}</EmojiText>
                        {chat.reactedTo && (
                          <span
                            role="button"
                            tabIndex={0}
                            aria-label={
                              chat.reactedTo.src
                                ? "Click to open media"
                                : "Couldn't find message"
                            }
                            onClick={(e) => {
                              e.stopPropagation()
                              toast(
                                chat.reactedTo?.src
                                  ? "Opening media"
                                  : "Couldn't find message"
                              )
                            }}
                            onKeyDown={(e) =>
                              e.key === "Enter" && e.currentTarget.click()
                            }
                            className="size-5 shrink-0 cursor-pointer overflow-hidden rounded-[4px] bg-wa-wash"
                          >
                            {chat.reactedTo.src && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={chat.reactedTo.src}
                                alt=""
                                className="size-full object-cover"
                              />
                            )}
                          </span>
                        )}
                      </span>
                    )}
                  </>
                )}
              </ChatListItemPreview>
              {chat.call && (
                <ChatListItemCallAction
                  kind={chat.call.kind}
                  video={chat.call.video}
                  onAction={() =>
                    toast(
                      chat.call!.kind === "join"
                        ? `Joining call in ${chat.name}`
                        : `Calling ${chat.name}…`
                    )
                  }
                  onDismiss={() => updateChat(chat.id, { call: undefined })}
                />
              )}
              <ChatListItemActions>
                {chat.muted && <IcNotificationsOff />}
                {chat.pinned && <IcPushPin className="rotate-45" />}
                {!!chat.unread && (
                  <Badge variant={chat.muted ? "muted" : "unread"}>
                    {chat.unread}
                  </Badge>
                )}
              </ChatListItemActions>
            </ChatListItemRow>
          </ChatListItemBody>
          {/* The hover chevron opens the same menu */}
          <span
            role="button"
            tabIndex={0}
            aria-label="Open chat context menu"
            onClick={(e) => {
              e.stopPropagation()
              const r = e.currentTarget.getBoundingClientRect()
              e.currentTarget.dispatchEvent(
                new MouseEvent("contextmenu", {
                  bubbles: true,
                  clientX: r.left,
                  clientY: r.bottom,
                })
              )
            }}
            className="absolute right-3 bottom-2 flex size-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground opacity-0 group-hover/chat:opacity-100 focus-visible:opacity-100"
          >
            <IcExpandMore className="size-5" />
          </span>
        </ChatListItem>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem
          onSelect={() => {
            if (chat.archived) return updateChat(chat.id, { archived: false })
            updateChat(chat.id, { archived: true })
            toast("Chat archived", {
              action: {
                label: "Undo",
                onClick: () => updateChat(chat.id, { archived: false }),
              },
            })
          }}
        >
          <IcArchive /> {chat.archived ? "Unarchive chat" : "Archive chat"}
        </ContextMenuItem>
        <ContextMenuItem
          onSelect={() => updateChat(chat.id, { muted: !chat.muted })}
        >
          <IcNotificationsOff />{" "}
          {chat.muted ? "Unmute notifications" : "Mute notifications"}
        </ContextMenuItem>
        <ContextMenuItem
          onSelect={() =>
            !chat.pinned && chats.filter((c) => c.pinned).length >= 3
              ? setConfirm({ kind: "pinLimit" })
              : updateChat(chat.id, { pinned: !chat.pinned })
          }
        >
          <IcPushPin /> {chat.pinned ? "Unpin chat" : "Pin chat"}
        </ContextMenuItem>
        <ContextMenuItem
          onSelect={() =>
            updateChat(chat.id, { unread: chat.unread ? undefined : 1 })
          }
        >
          <IcRead /> {chat.unread ? "Mark as read" : "Mark as unread"}
        </ContextMenuItem>
        <ContextMenuItem onSelect={() => toast("Added to Favorites")}>
          <IcSwitchAccount /> Add to list
        </ContextMenuItem>
        <ContextMenuItem
          onSelect={() => {
            if (chat.locked) {
              updateChat(chat.id, { locked: false })
              return toast("Chat unlocked")
            }
            if (chat.archived) return setConfirm({ kind: "lockArchived", chat })
            updateChat(chat.id, { locked: true })
            toast("Chat locked")
          }}
        >
          <IcLock /> {chat.locked ? "Unlock chat" : "Lock chat"}
        </ContextMenuItem>
        <ContextMenuItem
          onSelect={() => {
            setActiveId(chat.id)
            setPanel("info")
          }}
        >
          <IcInfo /> {chat.group ? "Group info" : "Contact info"}
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onSelect={() => setConfirm({ kind: "clear", chat })}>
          <IcDoNotDisturbOn /> Clear chat
        </ContextMenuItem>
        {!chat.group && (
          <ContextMenuItem
            onSelect={() =>
              chat.blocked
                ? updateChat(chat.id, { blocked: false })
                : setConfirm({ kind: "block", chat })
            }
          >
            <IcBlock /> {chat.blocked ? "Unblock" : "Block"}
          </ContextMenuItem>
        )}
        <ContextMenuItem
          variant="destructive"
          onSelect={() => {
            if (chat.group) return setConfirm({ kind: "exit", chat })
            setChats((cs) => cs.filter((c) => c.id !== chat.id))
            toast("Chat deleted")
          }}
        >
          <IcDelete /> {chat.group ? "Exit group and delete" : "Delete chat"}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
