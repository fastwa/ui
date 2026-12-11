import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Conversation area with the wallpaper colour
 * (systems-chat-background-wallpaper) and an optional subtle dot pattern
 * drawn in systems-chat-foreground-wallpaper.
 */
function ChatPanel({
  className,
  pattern = true,
  ...props
}: React.ComponentProps<"section"> & { pattern?: boolean }) {
  return (
    <section
      data-slot="chat-panel"
      className={cn(
        "relative flex min-h-0 min-w-0 flex-1 flex-col bg-wa-chat-wallpaper",
        pattern &&
          "bg-[radial-gradient(var(--wa-chat-doodle)_1.2px,transparent_1.2px)] bg-size-[18px_18px]",
        className
      )}
      {...props}
    />
  )
}

/** Scrollable message list, newest at the bottom. */
function ChatMessages({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-messages"
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-y-auto py-3 [scrollbar-width:thin]",
        className
      )}
      {...props}
    />
  )
}

/** Empty state for when no chat is selected. */
function ChatEmpty({
  className,
  icon,
  title,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  icon?: React.ReactNode
  title: React.ReactNode
}) {
  return (
    <div
      data-slot="chat-empty"
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-4 border-b-[6px] border-primary bg-wa-wash px-8 text-center",
        className
      )}
      {...props}
    >
      {icon && <div className="text-muted-foreground [&_svg]:size-16">{icon}</div>}
      <h2 className="text-[32px] leading-10 font-light text-foreground">{title}</h2>
      <div className="max-w-[460px] text-sm text-muted-foreground">{children}</div>
    </div>
  )
}

export { ChatPanel, ChatMessages, ChatEmpty }
