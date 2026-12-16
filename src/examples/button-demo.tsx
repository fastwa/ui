import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"

import { Button } from "@/registry/fastwa/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Filled</Button>
      <Button variant="tonal">Tonal</Button>
      <Button variant="gray">Gray</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="borderless">Borderless</Button>
      <Button variant="destructive-tonal">
        <IcDelete /> Delete
      </Button>
      <Button size="lg">
        <IcVideocam /> Start call
      </Button>
      <Button size="icon" aria-label="New chat">
        <IcAdd />
      </Button>
    </div>
  )
}
