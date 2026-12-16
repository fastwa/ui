import {
  IcCall,
  IcChannels,
  IcChatFilled,
  IcCommunities,
  IcFilter,
  IcStatus,
} from "@/registry/fastwa/lib/icons"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { NavBar, NavBarGroup, NavBarItem } from "@/registry/fastwa/ui/nav-bar"

export default function NavBarDemo() {
  return (
    <div className="h-[480px] overflow-hidden rounded-2xl border">
      <NavBar>
        <NavBarGroup>
          <NavBarItem label="Chats" active badge={120}>
            <IcChatFilled />
          </NavBarItem>
          <NavBarItem label="Calls">
            <IcCall />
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
    </div>
  )
}
