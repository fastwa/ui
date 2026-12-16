import * as React from "react"
import { IcAlternateEmail } from "@/registry/fastwa/icons/ic-alternate-email"
import { IcExpandMore } from "@/registry/fastwa/icons/ic-expand-more"

import { cn } from "@/lib/utils"

/** Floating button at the bottom-right of the conversation. */
function ScrollToBottom({
  className,
  unread,
  mention = false,
  ...props
}: React.ComponentProps<"button"> & { unread?: number; mention?: boolean }) {
  return (
    <div className="pointer-events-none absolute right-5 bottom-[84px] z-10 flex flex-col items-center gap-2">
      {mention && (
        <span className="pointer-events-auto flex size-[42px] items-center justify-center rounded-full bg-wa-composer text-wa-action-emphasized shadow-wa-floating">
          <IcAlternateEmail className="size-5" />
        </span>
      )}
      <button
        type="button"
        aria-label="Scroll to bottom"
        data-slot="scroll-to-bottom"
        className={cn(
          "pointer-events-auto relative flex size-[42px] cursor-pointer items-center justify-center rounded-full bg-wa-composer text-muted-foreground shadow-wa-floating transition-transform duration-200 ease-wa-emphasized animate-in zoom-in-75 fade-in-0 hover:text-foreground active:scale-95",
          className
        )}
        {...props}
      >
        <IcExpandMore className="size-6" />
        {unread != null && unread > 0 && (
          <span className="absolute -top-2 left-1/2 flex h-5 min-w-5 -translate-x-1/2 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground tabular-nums">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>
    </div>
  )
}

export { ScrollToBottom }
