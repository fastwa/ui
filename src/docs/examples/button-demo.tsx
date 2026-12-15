import { Plus, Trash2, Video } from "lucide-react"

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
        <Trash2 /> Delete
      </Button>
      <Button size="lg">
        <Video /> Start call
      </Button>
      <Button size="icon" aria-label="New chat">
        <Plus />
      </Button>
    </div>
  )
}
