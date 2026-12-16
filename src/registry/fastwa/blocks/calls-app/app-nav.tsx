"use client"

import { IcCallFilled } from "@/registry/fastwa/icons/ic-call-filled"
import { IcChannels } from "@/registry/fastwa/icons/ic-channels"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcCommunities } from "@/registry/fastwa/icons/ic-communities"
import { IcFilter } from "@/registry/fastwa/icons/ic-filter"
import { IcStatus } from "@/registry/fastwa/icons/ic-status"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { NavBar, NavBarGroup, NavBarItem } from "@/registry/fastwa/ui/nav-bar"

export function AppNav() {
  return (
    <NavBar>
      <NavBarGroup>
        <NavBarItem label="Chats" badge={12}>
          <IcChat />
        </NavBarItem>
        <NavBarItem label="Calls" active>
          <IcCallFilled />
        </NavBarItem>
        <NavBarItem label="Status" badge>
          <IcStatus />
        </NavBarItem>
        <NavBarItem label="Channels" badge>
          <IcChannels />
        </NavBarItem>
        <NavBarItem label="Communities">
          <IcCommunities />
        </NavBarItem>
      </NavBarGroup>
      <NavBarGroup>
        <NavBarItem label="Media">
          <IcFilter />
        </NavBarItem>
        <NavBarItem label="You">
          <Avatar size="xs">
            <AvatarFallback color="green">ME</AvatarFallback>
          </Avatar>
        </NavBarItem>
      </NavBarGroup>
    </NavBar>
  )
}
