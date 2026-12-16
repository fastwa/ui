"use client"

import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcArchive } from "@/registry/fastwa/icons/ic-archive"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcDoNotDisturbOn } from "@/registry/fastwa/icons/ic-do-not-disturb-on"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
import { IcExpandMore } from "@/registry/fastwa/icons/ic-expand-more"
import { IcFilterList } from "@/registry/fastwa/icons/ic-filter-list"
import { IcLabelOff } from "@/registry/fastwa/icons/ic-label-off"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcSwitchAccount } from "@/registry/fastwa/icons/ic-switch-account"
import { Button } from "@/registry/fastwa/ui/button"
import { ChipGroup, ChipGroupItem } from "@/registry/fastwa/ui/chip"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { toast } from "@/registry/fastwa/ui/toast"
import { useChat } from "./use-chat"

/** Search placeholder of each filter. */
export const SEARCH_PLACEHOLDER: Record<string, string> = {
  all: "Search or start a new chat",
  unread: "Search unread chats",
  favorites: "Search favorite chats",
  groups: "Search group chats",
  contacts: "Search chats with contacts",
  nonContacts: "Search chats with people who aren't in your contacts",
  mentions: "Search mentions and replies",
  community: "Search community chats",
}

export function ChatFilters() {
  const {
    listQuery,
    setListQuery,
    filter,
    setFilter,
    lists,
    setListEdit,
    setLists,
  } = useChat()
  return (
    <div className="flex flex-col gap-3 px-4 pb-3">
      {/* Placeholder follows the active filter */}
      <SearchInput
        value={listQuery}
        onValueChange={setListQuery}
        placeholder={
          SEARCH_PLACEHOLDER[filter] ??
          (filter.startsWith("list:")
            ? "Search labelled chats"
            : "Search or start a new chat")
        }
      />
      <ChipGroup
        aria-label="Chat filters"
        type="single"
        value={filter}
        onValueChange={(v) => v && setFilter(v)}
      >
        <ChipGroupItem value="all">All</ChipGroupItem>
        <ChipGroupItem value="unread" aria-label="Unread chats filter">
          Unread
        </ChipGroupItem>
        <ChipGroupItem value="favorites">Favorites</ChipGroupItem>
        <ChipGroupItem value="groups">Groups</ChipGroupItem>
        {lists.map((l) => (
          <ContextMenu key={l.id}>
            <ContextMenuTrigger asChild>
              <ChipGroupItem value={`list:${l.id}`}>{l.name}</ChipGroupItem>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem
                onSelect={() => setListEdit({ id: l.id, name: l.name })}
              >
                <IcEdit /> Edit
              </ContextMenuItem>
              <ContextMenuItem
                onSelect={() => toast("Manage lists would open here")}
              >
                <IcFilterList /> Manage lists
              </ContextMenuItem>
              <ContextMenuItem
                variant="destructive"
                onSelect={() => {
                  setLists((ls) => ls.filter((x) => x.id !== l.id))
                  if (filter === `list:${l.id}`) setFilter("all")
                }}
              >
                <IcDelete /> Delete list
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="More lists"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border text-muted-foreground hover:bg-wa-highlight"
            >
              <IcExpandMore className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" aria-label="Chat filters menu">
            <DropdownMenuItem onSelect={() => setFilter("unread")}>
              Unread chats
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setFilter("contacts")}>
              Contacts
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setFilter("nonContacts")}>
              Non-contacts
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setFilter("mentions")}>
              Mentions and replies
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setFilter("community")}>
              Communities
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={() => setListEdit({ id: "", name: "" })}
            >
              <IcAdd /> New list
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => toast("Manage lists would open here")}
            >
              <IcFilterList /> Manage lists
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ChipGroup>
    </div>
  )
}

export function ChatSelectionBar() {
  const {
    selecting,
    setSelecting,
    visible,
    updateChat,
    setLists,
    lists,
    filter,
    setConfirm,
  } = useChat()
  return (
    selecting && (
      /* Multi-select bar */
      <div className="flex h-12 shrink-0 items-center gap-2 border-y bg-wa-wash px-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Cancel"
          onClick={() => setSelecting(null)}
        >
          <IcClose />
        </Button>
        <span className="flex-1 text-sm">{selecting.length} selected</span>
        <Button
          size="sm"
          variant="borderless"
          onClick={() =>
            setSelecting(
              selecting.length === visible.length
                ? []
                : visible.map((c) => c.id)
            )
          }
        >
          {selecting.length === visible.length && visible.length > 0
            ? "Deselect all"
            : "Select all"}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Selection options"
              disabled={selecting.length === 0}
            >
              <IcMoreVert />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onSelect={() => {
                for (const id of selecting) updateChat(id, { archived: true })
                setSelecting(null)
              }}
            >
              <IcArchive /> Archive
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                setLists((ls) =>
                  ls.map((l, i) =>
                    i === 0
                      ? {
                          ...l,
                          chatIds: [...new Set([...l.chatIds, ...selecting])],
                        }
                      : l
                  )
                )
                setSelecting(null)
              }}
            >
              <IcSwitchAccount /> Change list
            </DropdownMenuItem>
            {lists.some((l) => l.id === filter) && (
              <DropdownMenuItem
                onSelect={() => {
                  setLists((ls) =>
                    ls.map((l) =>
                      l.id === filter
                        ? {
                            ...l,
                            chatIds: l.chatIds.filter(
                              (id) => !selecting.includes(id)
                            ),
                          }
                        : l
                    )
                  )
                  setSelecting(null)
                }}
              >
                <IcLabelOff /> Remove from a list
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onSelect={() => setConfirm({ kind: "clearSelected" })}
            >
              <IcDoNotDisturbOn /> Clear selected chats
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => setConfirm({ kind: "deleteSelected" })}
            >
              <IcDelete /> Delete selected chats
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  )
}
