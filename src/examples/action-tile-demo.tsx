import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"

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
