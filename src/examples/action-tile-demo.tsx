import {
  IcCall,
  IcPersonAdd,
  IcSearch,
  IcVideocam,
} from "@/registry/fastwa/lib/icons"

import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"

export default function ActionTileDemo() {
  return (
    <ActionTileGroup className="w-full max-w-md">
      <ActionTile icon={<IcCall />} label="Audio" />
      <ActionTile icon={<IcVideocam />} label="Video" />
      <ActionTile icon={<IcPersonAdd />} label="Add" />
      <ActionTile icon={<IcSearch />} label="Search" loading />
    </ActionTileGroup>
  )
}
