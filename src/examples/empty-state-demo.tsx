import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"

import { Button } from "@/registry/fastwa/ui/button"
import { BlockingScreen, EmptyState } from "@/registry/fastwa/ui/empty-state"

export default function EmptyStateDemo() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border">
        <EmptyState
          icon={<IcGrade />}
          title="No starred messages"
          description="Tap and hold on any message to star it, so you can easily find it later."
        />
      </div>
      <div className="overflow-hidden rounded-2xl border">
        <BlockingScreen
          icon={<IcBlock />}
          title="Your account is temporarily banned"
          actions={<Button variant="outline">Learn more</Button>}
        >
          You can use the app again in 23 hours.
        </BlockingScreen>
      </div>
    </div>
  )
}
