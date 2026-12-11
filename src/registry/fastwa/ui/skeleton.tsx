import * as React from "react"

import { cn } from "@/lib/utils"

/** Glimmer placeholder (12px radius by default). */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-xl bg-wa-badge-muted-dot", className)}
      {...props}
    />
  )
}

/** Placeholder for a 72px chat row while the list loads. */
function ChatListItemSkeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-item-skeleton"
      className={cn("flex h-[72px] items-center gap-3 px-3", className)}
      {...props}
    >
      <Skeleton className="size-[49px] shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between gap-6">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-3 w-10" />
        </div>
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  )
}

export { Skeleton, ChatListItemSkeleton }
