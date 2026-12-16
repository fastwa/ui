import { Button } from "@/registry/fastwa/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/fastwa/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="gray">Disappearing messages</Button>
      </PopoverTrigger>
      <PopoverContent arrow className="text-sm">
        Disappearing messages are on. New messages vanish after 7 days.
      </PopoverContent>
    </Popover>
  )
}
