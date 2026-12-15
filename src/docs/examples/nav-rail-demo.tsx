import { CircleDashed, MessageCircle, Phone, Settings, Star, Users } from "lucide-react"

import { NavRail, NavRailGroup, NavRailItem, NavRailSeparator } from "@/registry/fastwa/ui/nav-rail"

export default function NavRailDemo() {
  return (
    <div className="h-96 overflow-hidden rounded-2xl border">
      <NavRail>
        <NavRailGroup>
          <NavRailItem label="Chats" active badge={4}><MessageCircle /></NavRailItem>
          <NavRailItem label="Calls"><Phone /></NavRailItem>
          <NavRailItem label="Status" badge><CircleDashed /></NavRailItem>
          <NavRailItem label="Communities"><Users /></NavRailItem>
        </NavRailGroup>
        <NavRailGroup>
          <NavRailItem label="Starred messages"><Star /></NavRailItem>
          <NavRailSeparator />
          <NavRailItem label="Settings"><Settings /></NavRailItem>
        </NavRailGroup>
      </NavRail>
    </div>
  )
}
