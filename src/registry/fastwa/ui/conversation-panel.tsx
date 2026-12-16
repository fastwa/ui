import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Conversation area: systems-chat-background-wallpaper with the doodle
 * illustration on top. The doodle (540×960 webp with alpha) is used as a
 * mask filled with systems-chat-foreground-wallpaper, so it follows the
 * theme (#EAE0D3 in light, white 10% in dark).
 */
function ConversationPanel({
  className,
  pattern = true,
  doodleUrl = "/wallpaper/doodle.webp",
  style,
  ...props
}: React.ComponentProps<"section"> & {
  /** Show the doodle wallpaper. */
  pattern?: boolean
  /** Doodle image (alpha is used as the mask). */
  doodleUrl?: string
}) {
  return (
    <section
      data-slot="conversation-panel"
      className={cn(
        "relative isolate flex min-h-0 min-w-0 flex-1 flex-col bg-wa-chat-wallpaper",
        pattern &&
          "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-wa-chat-doodle before:[mask-image:var(--wa-doodle)] before:[mask-repeat:repeat] before:[mask-size:400px_auto] before:[-webkit-mask-image:var(--wa-doodle)] before:[-webkit-mask-size:400px_auto]",
        className
      )}
      style={
        pattern
          ? ({
              "--wa-doodle": `url(${doodleUrl})`,
              ...style,
            } as React.CSSProperties)
          : style
      }
      {...props}
    />
  )
}

/** Scrollable message list, newest at the bottom. */
function ConversationMsgs({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="conversation-msgs"
      className={cn(
        // Messages size themselves by this width, not by the window.
        "@container flex min-h-0 flex-1 flex-col overflow-y-auto py-3",
        className
      )}
      {...props}
    />
  )
}

/** Empty state for when no chat is selected. */
function IntroPanel({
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
      data-slot="intro-panel"
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-4 border-b-[6px] border-primary bg-wa-wash px-8 text-center",
        className
      )}
      {...props}
    >
      {icon && (
        <div className="text-muted-foreground [&_svg]:size-16">{icon}</div>
      )}
      <h2 className="text-[32px] leading-10 font-light text-foreground">
        {title}
      </h2>
      <div className="max-w-[460px] text-sm text-muted-foreground">
        {children}
      </div>
    </div>
  )
}

export { ConversationPanel, ConversationMsgs, IntroPanel }
