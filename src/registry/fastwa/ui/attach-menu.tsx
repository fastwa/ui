"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { IcCalendarMonthFilled } from "@/registry/fastwa/icons/ic-calendar-month-filled"
import { IcDescriptionFilled } from "@/registry/fastwa/icons/ic-description-filled"
import { IcFilterFilled } from "@/registry/fastwa/icons/ic-filter-filled"
import { IcHeadphonesFilled } from "@/registry/fastwa/icons/ic-headphones-filled"
import { IcPersonFilled } from "@/registry/fastwa/icons/ic-person-filled"
import { IcPhotoCameraFilled } from "@/registry/fastwa/icons/ic-photo-camera-filled"
import { IcPoll } from "@/registry/fastwa/icons/ic-poll"
import { IcStickerPlusCreateFilled } from "@/registry/fastwa/icons/ic-sticker-plus-create-filled"
import { IcTrophyFilled } from "@/registry/fastwa/icons/ic-trophy-filled"

import { cn } from "@/lib/utils"

export type AttachOption =
  | "document"
  | "media"
  | "camera"
  | "audio"
  | "contact"
  | "poll"
  | "pix"
  | "event"
  | "sticker"
  /** For channels. Not shown unless you list it in `options`. */
  | "quiz"

const OPTIONS: Record<
  AttachOption,
  {
    label: string
    icon: React.ComponentType<{ className?: string }>
    color: string
  }
> = {
  document: {
    label: "Document",
    icon: IcDescriptionFilled,
    color: "text-wa-avatar-purple-foreground",
  },
  media: {
    label: "Photos & videos",
    icon: IcFilterFilled,
    color: "text-wa-avatar-cobalt-foreground",
  },
  camera: {
    label: "Camera",
    icon: IcPhotoCameraFilled,
    color: "text-wa-avatar-pink-foreground",
  },
  audio: {
    label: "Audio",
    icon: IcHeadphonesFilled,
    color: "text-wa-avatar-orange-foreground",
  },
  contact: {
    label: "Contact",
    icon: IcPersonFilled,
    color: "text-wa-avatar-sky-blue-foreground",
  },
  poll: {
    label: "Poll",
    icon: IcPoll,
    color: "text-wa-avatar-yellow-foreground",
  },
  // Brazil-only payment entry; painted with --WDS-secondary-positive.
  pix: { label: "Pix", icon: PixGlyph, color: "text-wa-positive" },
  event: {
    label: "Event",
    icon: IcCalendarMonthFilled,
    color: "text-wa-avatar-red-foreground",
  },
  sticker: {
    label: "New sticker",
    icon: IcStickerPlusCreateFilled,
    color: "text-wa-avatar-green-foreground",
  },
  quiz: { label: "Quiz", icon: IcTrophyFilled, color: "text-[#7f66ff]" },
}

/** The "+" menu in the composer with coloured attachment types. */
function AttachMenu({
  children,
  options = [
    "document",
    "media",
    "camera",
    "audio",
    "contact",
    "poll",
    "pix",
    "event",
    "sticker",
  ],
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
      <DropdownMenuPrimitive.Trigger asChild>
        {children}
      </DropdownMenuPrimitive.Trigger>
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

// Glyphs from the web client's attach menu (WDS filled icons).
/**
 * pix-logo. The capture also draws a #86A3B3 circle behind it, but the web
 * client hides that rect (opacity 0) and fills the mark with
 * --WDS-secondary-positive, so only the green logo shows.
 */
function PixGlyph({ className }: { className?: string }) {
  return (
    // The mark spans ~8.8–23.2 of the 32px canvas: crop to it (plus the
    // 24px icons' margin) so it renders as large as its neighbours.
    <svg
      viewBox="7.75 7.75 16.5 16.5"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M20.03 19.82a2.1 2.1 0 0 1-1.5-.62l-2.16-2.16a.41.41 0 0 0-.56 0l-2.17 2.16a2.1 2.1 0 0 1-1.5.62h-.42l2.74 2.74a2.19 2.19 0 0 0 3.1 0l2.73-2.74h-.26Zm-7.89-7.64a2.1 2.1 0 0 1 1.5.62l2.17 2.16a.4.4 0 0 0 .56 0l2.16-2.16a2.1 2.1 0 0 1 1.5-.62h.26l-2.74-2.74a2.19 2.19 0 0 0-3.1 0l-2.73 2.74h.42Z"
      />
      <path
        fill="currentColor"
        d="M22.56 14.45 20.9 12.8a.32.32 0 0 1-.12.02h-.75c-.4 0-.77.16-1.05.43l-2.16 2.16a1.04 1.04 0 0 1-1.46 0l-2.17-2.17a1.49 1.49 0 0 0-1.05-.43h-.92c-.04 0-.08 0-.11-.02l-1.67 1.66a2.19 2.19 0 0 0 0 3.1l1.66 1.66a.31.31 0 0 1 .12-.02h.92c.4 0 .77-.16 1.05-.43l2.17-2.17c.39-.4 1.07-.4 1.46 0l2.16 2.16c.28.27.66.43 1.05.43h.75c.04 0 .08 0 .12.02l1.66-1.65a2.19 2.19 0 0 0 0-3.1"
      />
    </svg>
  )
}

export { AttachMenu }
