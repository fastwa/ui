import { Button } from "@/registry/fastwa/ui/button"
import { Shortcut } from "@/registry/fastwa/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/fastwa/ui/tooltip"

export default function TooltipDemo() {
  return (
    <div className="flex gap-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="gray">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>
          New chat <Shortcut modifiers={["ctrl", "alt"]} keys={["N"]} />
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="gray">With caret</Button>
        </TooltipTrigger>
        <TooltipContent arrow>Pinned chats stay on top</TooltipContent>
      </Tooltip>
    </div>
  )
}
