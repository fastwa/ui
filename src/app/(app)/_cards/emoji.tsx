import { Card } from "@/components/ui/card"
import EmojiPickerDemo from "@/examples/emoji-picker-demo"
import ReactionPickerDemo from "@/examples/reaction-picker-demo"

export function Emoji() {
  return (
    <Card className="gap-4 overflow-hidden pt-4 pb-0">
      <div className="flex justify-center px-4">
        <ReactionPickerDemo />
      </div>
      <div className="*:first:max-w-none *:first:rounded-none *:first:border-0 *:first:border-t">
        <EmojiPickerDemo />
      </div>
    </Card>
  )
}
