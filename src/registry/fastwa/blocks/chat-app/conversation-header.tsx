"use client"

import * as React from "react"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCheckBox } from "@/registry/fastwa/icons/ic-check-box"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcDisappearingMessages } from "@/registry/fastwa/icons/ic-disappearing-messages"
import { IcDoNotDisturbOn } from "@/registry/fastwa/icons/ic-do-not-disturb-on"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcFavorite } from "@/registry/fastwa/icons/ic-favorite"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"
import { IcLogout } from "@/registry/fastwa/icons/ic-logout"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcNotificationsOff } from "@/registry/fastwa/icons/ic-notifications-off"
import { IcPalette } from "@/registry/fastwa/icons/ic-palette"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcVerifiedFilled } from "@/registry/fastwa/icons/ic-verified-filled"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  ChatHeader,
  ChatHeaderActions,
  ChatHeaderInfo,
  ChatHeaderSubtitle,
  ChatHeaderTitle,
} from "@/registry/fastwa/ui/chat-header"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/fastwa/ui/popover"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { toast } from "@/registry/fastwa/ui/toast"
import { authorAvatar, initials } from "./data"
import { useChat } from "./use-chat"

/** Presence is fetched after the chat opens. */
export function Presence() {
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), 600)
    return () => clearTimeout(t)
  }, [])
  return <>{ready ? "online" : "Loading…"}</>
}

export function ConversationHeader() {
  const {
    active,
    setPanel,
    setConfirm,
    setDraft,
    setCallPick,
    callPick,
    setMsgSelect,
    updateChat,
    setEphemeralPick,
    ephemeral,
    scheduledCount,
    setScheduleLimit,
    setScheduling,
  } = useChat()
  return (
    <ChatHeader>
      <Avatar>
        <AvatarFallback color={getAvatarColor(active.name)}>
          {active.group ? <IcGroupFilled /> : initials(active.name)}
        </AvatarFallback>
      </Avatar>
      <ChatHeaderInfo onClick={() => setPanel("info")}>
        <ChatHeaderTitle className="flex items-center gap-1">
          {active.name}
          {active.id === "4" && (
            /* Opens the verified badge explanation */
            <span
              role="button"
              tabIndex={0}
              aria-label="Verified account"
              onClick={(e) => {
                e.stopPropagation()
                setConfirm({ kind: "verified" })
              }}
              className="inline-flex cursor-pointer text-primary"
            >
              <IcVerifiedFilled className="size-4" />
            </span>
          )}
        </ChatHeaderTitle>
        <ChatHeaderSubtitle>
          {active.sendBlocked === "admins" ? (
            "Only admins can send messages"
          ) : active.group ? (
            "Ana, Pedro, You"
          ) : active.id === "4" ? (
            "Official WhatsApp account"
          ) : active.id === "6" || active.id === "7" ? (
            "click here for contact info"
          ) : (
            <Presence key={active.id} />
          )}
        </ChatHeaderSubtitle>
      </ChatHeaderInfo>
      {active.id === "2" && (
        <button
          type="button"
          aria-label="Quote text status"
          onClick={() => setDraft("> In a meeting until 3pm\n")}
          className="hidden max-w-[180px] cursor-pointer truncate rounded-2xl rounded-bl-sm bg-wa-wash px-3 py-1 text-xs md:block"
        >
          🗓️ In a meeting until 3pm
        </button>
      )}
      <ChatHeaderActions>
        {active.group ? (
          <Popover onOpenChange={(o) => o && setCallPick(["Ana", "Pedro"])}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Group call">
                <IcVideocam />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="w-80 p-0 shadow-[0_12px_16px_-4px_rgb(10_10_10/.1)]"
            >
              <p className="px-4 pt-4 pb-2 text-sm text-muted-foreground">
                Select people to start a call
              </p>
              <div className="flex flex-col pb-2">
                {["Ana", "Pedro"].map((n) => (
                  <label
                    key={n}
                    className="flex h-14 cursor-pointer items-center gap-3 px-4 hover:bg-wa-highlight"
                  >
                    <Avatar size="sm">
                      <AvatarFallback
                        color={authorAvatar[n] ?? getAvatarColor(n)}
                      >
                        {n[0]}
                      </AvatarFallback>
                    </Avatar>
                    <span className="flex-1 text-base">{n}</span>
                    <Checkbox
                      checked={callPick.includes(n)}
                      onCheckedChange={(v) =>
                        setCallPick((p) =>
                          v ? [...p, n] : p.filter((x) => x !== n)
                        )
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t px-4 py-3">
                <span className="flex-1 text-sm text-muted-foreground">
                  {callPick.length} selected
                </span>
                {(["voice", "video"] as const).map((t) => (
                  <PopoverClose key={t} asChild>
                    <Button
                      size="sm"
                      variant={t === "video" ? "filled" : "tonal"}
                      disabled={callPick.length === 0}
                      aria-label={`Call ${callPick.length} selected (${t})`}
                      onClick={() => toast(`Calling ${callPick.join(", ")}…`)}
                    >
                      {t === "video" ? <IcVideocam /> : <IcCall />}{" "}
                      {t === "video" ? "Video" : "Voice"}
                    </Button>
                  </PopoverClose>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        ) : (
          <>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Video call"
              onClick={() => setConfirm({ kind: "guide" })}
            >
              <IcVideocam />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Voice call">
              <IcCall />
            </Button>
          </>
        )}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Search"
          onClick={() => setPanel("search")}
        >
          <IcSearch />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Chat menu">
              <IcMoreVert />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setPanel("info")}>
              <IcInfo /> {active.group ? "Group info" : "Contact info"}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setMsgSelect([])}>
              <IcCheckBox /> Select messages
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => updateChat(active.id, { muted: !active.muted })}
            >
              <IcNotificationsOff />{" "}
              {active.muted ? "Unmute notifications" : "Mute notifications"}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setPanel("theme")}>
              <IcPalette /> Chat theme
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => setEphemeralPick(ephemeral[active.id] ?? "Off")}
            >
              <IcDisappearingMessages /> Disappearing messages
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => updateChat(active.id, { pinned: !active.pinned })}
            >
              <IcFavorite />{" "}
              {active.pinned ? "Remove from favourites" : "Add to favourites"}
            </DropdownMenuItem>
            {active.group && (
              <DropdownMenuItem
                onSelect={() => toast("Starting a group call…")}
              >
                <IcCall /> New group call
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onSelect={() => {
                const sel = window.getSelection()?.toString()
                if (sel) void navigator.clipboard?.writeText(sel)
                toast(sel ? "Copied" : "Select text in the chat first")
              }}
            >
              <IcContentCopy /> Copy selection
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() =>
                scheduledCount >= 3 ? setScheduleLimit(true) : setScheduling("")
              }
            >
              <IcSchedule /> Schedule message
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast("Exporting chat…")}>
              <IcDownload /> Export chat
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={() => setConfirm({ kind: "clear", chat: active })}
            >
              <IcDoNotDisturbOn /> Clear chat
            </DropdownMenuItem>
            {active.group ? (
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setConfirm({ kind: "exit", chat: active })}
              >
                <IcLogout /> Exit group
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setConfirm({ kind: "block", chat: active })}
              >
                <IcBlock /> Block
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </ChatHeaderActions>
    </ChatHeader>
  )
}
