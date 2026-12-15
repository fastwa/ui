import { Phone, Search, UserPlus, Video } from "lucide-react"

import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"

export default function ActionTileDemo() {
  return (
    <ActionTileGroup className="w-full max-w-md">
      <ActionTile icon={<Phone />} label="Audio" />
      <ActionTile icon={<Video />} label="Video" />
      <ActionTile icon={<UserPlus />} label="Add" />
      <ActionTile icon={<Search />} label="Search" loading />
    </ActionTileGroup>
  )
}
