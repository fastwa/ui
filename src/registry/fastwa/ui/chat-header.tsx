import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/** 64px bar above the conversation (and above side panels). */
function ChatHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="chat-header"
      className={cn(
        "z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4",
        className
      )}
      {...props}
    />
  )
}

function ChatHeaderInfo({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="chat-header-info"
      className={cn(
        "flex min-w-0 flex-1 cursor-pointer flex-col items-start justify-center text-left outline-none",
        className
      )}
      {...props}
    />
  )
}

function ChatHeaderTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-header-title"
      className={cn(
        "max-w-full truncate text-base leading-[21px] font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatHeaderSubtitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-header-subtitle"
      className={cn(
        "max-w-full truncate text-xs leading-5 text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatHeaderActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-header-actions"
      className={cn("flex shrink-0 items-center gap-1", className)}
      {...props}
    />
  )
}

/** Large left-aligned title used at the top of the chat list ("Chats"). */
function PanelTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="panel-title"
      className={cn(
        "flex-1 text-[22px] leading-7 font-bold text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  ChatHeader,
  ChatHeaderInfo,
  ChatHeaderTitle,
  ChatHeaderSubtitle,
  ChatHeaderActions,
  PanelTitle,
}
