"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import {
  BarChart3,
  CalendarDays,
  Camera,
  FileText,
  Headphones,
  Image as ImageIcon,
  ListChecks,
  Sticker,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"

export type AttachOption =
  | "document"
  | "media"
  | "camera"
  | "audio"
  | "contact"
  | "poll"
  | "quiz"
  | "event"
  | "sticker"

const OPTIONS: Record<
  AttachOption,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  document: { label: "Document", icon: FileText, color: "text-wa-avatar-purple-foreground" },
  media: { label: "Photos & videos", icon: ImageIcon, color: "text-wa-avatar-cobalt-foreground" },
  camera: { label: "Camera", icon: Camera, color: "text-wa-avatar-pink-foreground" },
  audio: { label: "Audio", icon: Headphones, color: "text-wa-avatar-orange-foreground" },
  contact: { label: "Contact", icon: UserRound, color: "text-wa-avatar-sky-blue-foreground" },
  poll: { label: "Poll", icon: BarChart3, color: "text-wa-avatar-yellow-foreground" },
  quiz: { label: "Quiz", icon: ListChecks, color: "text-wa-avatar-teal-foreground" },
  event: { label: "Event", icon: CalendarDays, color: "text-wa-avatar-red-foreground" },
  sticker: { label: "New sticker", icon: Sticker, color: "text-wa-avatar-green-foreground" },
}

/** The "+" menu in the composer with coloured attachment types. */
function AttachMenu({
  children,
  options = ["document", "media", "camera", "audio", "contact", "poll", "quiz", "event", "sticker"],
  onSelect,
  side = "top",
  align = "start",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root> & {
  /** Trigger element. */
  children: React.ReactNode
  options?: AttachOption[]
  onSelect?: (option: AttachOption) => void
  side?: "top" | "bottom"
  align?: "start" | "center" | "end"
}) {
  return (
    <DropdownMenuPrimitive.Root {...props}>
      <DropdownMenuPrimitive.Trigger asChild>{children}</DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          data-slot="attach-menu"
          side={side}
          align={align}
          sideOffset={12}
          className={cn(
            "z-50 min-w-[220px] rounded-2xl bg-popover p-2 text-popover-foreground shadow-wa-menu",
            "origin-(--radix-dropdown-menu-content-transform-origin) data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
          )}
        >
          {options.map((key) => {
            const o = OPTIONS[key]
            const Icon = o.icon
            return (
              <DropdownMenuPrimitive.Item
                key={key}
                onSelect={() => onSelect?.(key)}
                className="flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm outline-hidden select-none data-[highlighted]:bg-wa-highlight"
              >
                <Icon className={cn("size-5", o.color)} />
                {o.label}
              </DropdownMenuPrimitive.Item>
            )
          })}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  )
}

export { AttachMenu }
