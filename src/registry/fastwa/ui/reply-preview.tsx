import * as React from "react"
import { IcClose } from "@/registry/fastwa/icons/ic-close"

import { cn } from "@/lib/utils"

/**
 * Quoted message shown above the composer while replying / editing.
 */
function ReplyPreview({
  className,
  author,
  children,
  thumbnail,
  onClose,
  accentClassName = "bg-primary",
  authorClassName = "text-wa-action-emphasized",
  missing,
  ...props
}: React.ComponentProps<"div"> & {
  /** Quoted status that expired or was deleted. */
  missing?: "status"
  author: React.ReactNode
  thumbnail?: string
  onClose?: () => void
  accentClassName?: string
  authorClassName?: string
}) {
  return (
    <div
      data-slot="reply-preview"
      className={cn(
        "mx-4 mb-1 flex items-center gap-2 rounded-2xl bg-wa-composer p-1.5 shadow-wa-bubble duration-150 animate-in fade-in-0 slide-in-from-bottom-2",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 overflow-hidden rounded-xl bg-wa-wash dark:bg-black/20">
        <span className={cn("w-1 shrink-0", accentClassName)} />
        <div className="min-w-0 flex-1 px-3 py-2">
          <div
            className={cn("truncate text-[13px] font-medium", authorClassName)}
          >
            {author}
          </div>
          <div className="line-clamp-2 text-[13px] text-muted-foreground">
            {missing === "status" ? (
              <span className="italic">Status update not found</span>
            ) : (
              children
            )}
          </div>
        </div>
        {thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt=""
            className="size-[58px] shrink-0 object-cover"
          />
        )}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Cancel reply"
          onClick={onClose}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
        >
          <IcClose className="size-5" />
        </button>
      )}
    </div>
  )
}

export { ReplyPreview }
