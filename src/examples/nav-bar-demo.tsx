import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcChatFilled } from "@/registry/fastwa/icons/ic-chat-filled"
import { IcCommunities } from "@/registry/fastwa/icons/ic-communities"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcSettings } from "@/registry/fastwa/icons/ic-settings"
import { IcStatus } from "@/registry/fastwa/icons/ic-status"

import {
  NavBar,
  NavBarGroup,
  NavBarItem,
  NavBarSeparator,
} from "@/registry/fastwa/ui/nav-bar"

export default function NavBarDemo() {
  return (
    <div className="h-96 overflow-hidden rounded-2xl border">
      <NavBar>
        <NavBarGroup>
          <NavBarItem label="Chats" active badge={4}>
            <IcChatFilled />
          </NavBarItem>
          <NavBarItem label="Calls">
            <IcCall />
          </NavBarItem>
          <NavBarItem label="Status" badge>
            <IcStatus />
          </NavBarItem>
          <NavBarItem label="Communities">
            <IcCommunities />
          </NavBarItem>
        </NavBarGroup>
        <NavBarGroup>
          <NavBarItem label="Starred messages">
            <IcGrade />
          </NavBarItem>
          <NavBarSeparator />
          <NavBarItem label="Settings">
            <IcSettings />
          </NavBarItem>
        </NavBarGroup>
      </NavBar>
    </div>
  )
}
