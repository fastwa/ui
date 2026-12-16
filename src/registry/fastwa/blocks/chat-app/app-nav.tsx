"use client"

import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcChatFilled } from "@/registry/fastwa/icons/ic-chat-filled"
import { IcCommunities } from "@/registry/fastwa/icons/ic-communities"
import { IcEvent } from "@/registry/fastwa/icons/ic-event"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcGradeFilled } from "@/registry/fastwa/icons/ic-grade-filled"
import { IcSettings } from "@/registry/fastwa/icons/ic-settings"
import { IcStatus } from "@/registry/fastwa/icons/ic-status"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/registry/fastwa/ui/popover"
import {
  NavBar,
  NavBarGroup,
  NavBarItem,
  NavBarSeparator,
} from "@/registry/fastwa/ui/nav-bar"
import { useChat } from "./use-chat"

export function AppNav() {
  const {
    chats,
    callsNux,
    setCallsNux,
    setConfirm,
    starredOpen,
    setNewChat,
    setStarredOpen,
  } = useChat()
  return (
    <NavBar>
      <NavBarGroup>
        <NavBarItem
          label="Chats"
          active
          badge={chats.reduce(
            (n, c) => n + (c.unread && !c.muted ? c.unread : 0),
            0
          )}
        >
          <IcChatFilled />
        </NavBarItem>
        <Popover open={callsNux} onOpenChange={setCallsNux}>
          <PopoverAnchor asChild>
            <span className="flex">
              <NavBarItem label="Calls" onClick={() => setCallsNux(false)}>
                <IcCall />
              </NavBarItem>
            </span>
          </PopoverAnchor>
          <PopoverContent
            side="right"
            align="start"
            arrow
            className="w-64 px-3 pt-[9px] pb-[11px] text-sm"
          >
            <p>View recent calls, or start a new one with up to 32 people.</p>
            <div className="flex justify-end pt-2">
              <Button
                size="sm"
                variant="borderless"
                onClick={() => setCallsNux(false)}
              >
                OK
              </Button>
            </div>
          </PopoverContent>
        </Popover>
        <NavBarItem label="Status" aria-label="Updates in Status" badge>
          <IcStatus />
        </NavBarItem>
        <NavBarItem
          label="Events"
          aria-label="Updates in Events"
          onClick={() => setConfirm({ kind: "eventLink", state: "error" })}
        >
          <IcEvent />
        </NavBarItem>
        <NavBarItem label="Communities">
          <IcCommunities />
        </NavBarItem>
      </NavBarGroup>
      <NavBarGroup>
        <NavBarItem
          label="Starred messages"
          active={starredOpen}
          onClick={() => {
            setNewChat(false)
            setStarredOpen((o) => !o)
          }}
        >
          {starredOpen ? <IcGradeFilled /> : <IcGrade />}
        </NavBarItem>
        <NavBarItem label="Settings">
          <IcSettings />
        </NavBarItem>
        <NavBarSeparator />
        <Avatar size="sm">
          <AvatarFallback color="green">ME</AvatarFallback>
        </Avatar>
      </NavBarGroup>
    </NavBar>
  )
}
