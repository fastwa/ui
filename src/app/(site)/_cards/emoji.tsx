import { Card } from "@/registry/fastwa/ui/card"
import EmojiPickerDemo from "@/docs/examples/emoji-picker-demo"
import ReactionPickerDemo from "@/docs/examples/reaction-picker-demo"

export function Emoji() {
  return (
    <Card className="gap-4 overflow-hidden pt-4 pb-0">
      <div className="flex justify-center px-4">
        <ReactionPickerDemo />
      </div>
      <div className="[&_.max-w-md]:max-w-none [&_.max-w-md]:rounded-none [&_.max-w-md]:border-0 [&_.max-w-md]:border-t">
        <EmojiPickerDemo />
      </div>
    </Card>
  )
}
