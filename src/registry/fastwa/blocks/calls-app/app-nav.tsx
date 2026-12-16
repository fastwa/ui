"use client"

import {
  IcCallFilled,
  IcChannels,
  IcChat,
  IcCommunities,
  IcFilter,
  IcStatus,
} from "@/registry/fastwa/lib/icons"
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
