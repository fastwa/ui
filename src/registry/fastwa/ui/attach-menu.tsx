"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { ListChecks } from "lucide-react"

import { cn } from "@/lib/utils"

export type AttachOption =
  | "document"
  | "media"
  | "camera"
  | "audio"
  | "contact"
  | "poll"
  | "pix"
  | "quiz"
  | "event"
  | "sticker"

const OPTIONS: Record<
  AttachOption,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  document: { label: "Document", icon: DocumentGlyph, color: "text-wa-avatar-purple-foreground" },
  media: { label: "Photos & videos", icon: MediaGlyph, color: "text-wa-avatar-cobalt-foreground" },
  camera: { label: "Camera", icon: CameraGlyph, color: "text-wa-avatar-pink-foreground" },
  audio: { label: "Audio", icon: AudioGlyph, color: "text-wa-avatar-orange-foreground" },
  contact: { label: "Contact", icon: ContactGlyph, color: "text-wa-avatar-sky-blue-foreground" },
  poll: { label: "Poll", icon: PollGlyph, color: "text-wa-avatar-yellow-foreground" },
  // Brazil-only payment entry; painted with --WDS-secondary-positive.
  pix: { label: "Pix", icon: PixGlyph, color: "text-wa-positive" },
  quiz: { label: "Quiz", icon: ListChecks, color: "text-wa-avatar-teal-foreground" },
  event: { label: "Event", icon: EventGlyph, color: "text-wa-avatar-red-foreground" },
  sticker: { label: "New sticker", icon: StickerGlyph, color: "text-wa-avatar-green-foreground" },
}

/** The "+" menu in the composer with coloured attachment types. */
function AttachMenu({
  children,
  options = ["document", "media", "camera", "audio", "contact", "poll", "pix", "quiz", "event", "sticker"],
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

// Glyphs from the web client's attach menu (WDS filled icons).
/** ic-description-filled */
function DocumentGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M9 18h6c.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71 0-.28-.1-.52-.29-.71A.97.97 0 0 0 15 16H9c-.28 0-.52.1-.71.29A.94.94 0 0 0 8 17c0 .28.1.52.29.71.19.2.43.29.71.29Zm0-4h6c.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71 0-.28-.1-.52-.29-.71A.97.97 0 0 0 15 12H9c-.28 0-.52.1-.71.29A.94.94 0 0 0 8 13c0 .28.1.52.29.71.19.2.43.29.71.29Zm-3 8c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V4c0-.55.2-1.02.59-1.41C4.98 2.19 5.45 2 6 2h7.18a1.97 1.97 0 0 1 1.4.58l4.85 4.84a1.94 1.94 0 0 1 .57 1.4V20c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H6Zm7-14c0 .28.1.52.29.71.19.2.43.29.71.29h4l-5-5v4Z" />
    </svg>
  )
}

/** ic-filter-filled */
function MediaGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.25 12.5 12.1 11a.48.48 0 0 0-.4-.2c-.17 0-.3.07-.4.2l-1.68 2.2a.47.47 0 0 0-.06.53c.1.18.25.27.46.27h7.96c.21 0 .37-.1.46-.28.09-.18.07-.35-.07-.52l-2.42-3.17a.48.48 0 0 0-.4-.2c-.17 0-.3.06-.4.2l-1.9 2.47ZM8 18c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V4c0-.55.2-1.02.59-1.41C6.98 2.19 7.45 2 8 2h12c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v12c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H8Zm-4 4c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V7c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71v13h13c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 17 22H4Z" />
    </svg>
  )
}

/** ic-photo-camera-filled */
function CameraGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 17.5c1.25 0 2.31-.44 3.19-1.31A4.34 4.34 0 0 0 16.5 13c0-1.25-.44-2.31-1.31-3.19A4.34 4.34 0 0 0 12 8.5c-1.25 0-2.31.44-3.19 1.31A4.34 4.34 0 0 0 7.5 13c0 1.25.44 2.31 1.31 3.19A4.34 4.34 0 0 0 12 17.5Zm0-2c-.7 0-1.3-.24-1.78-.72A2.41 2.41 0 0 1 9.5 13c0-.7.24-1.3.72-1.78A2.41 2.41 0 0 1 12 10.5a2.44 2.44 0 0 1 2.5 2.5 2.44 2.44 0 0 1-2.5 2.5ZM4 21c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V7c0-.55.2-1.02.59-1.41C2.98 5.19 3.45 5 4 5h3.15L8.4 3.65A2 2 0 0 1 9.87 3h4.26a2 2 0 0 1 1.47.65L16.85 5H20c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v12c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H4Z" />
    </svg>
  )
}

/** ic-headphones-filled */
function AudioGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M7 21H5c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41v-7c0-1.25.24-2.42.71-3.51A9.15 9.15 0 0 1 8.5 3.7 8.7 8.7 0 0 1 12 3a8.7 8.7 0 0 1 3.51.71A9.15 9.15 0 0 1 20.3 8.5 8.7 8.7 0 0 1 21 12v7c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59h-2c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41v-4c0-.55.2-1.02.59-1.41.39-.4.86-.59 1.41-.59h2v-1c0-1.95-.68-3.6-2.04-4.96A6.75 6.75 0 0 0 12 5c-1.95 0-3.6.68-4.96 2.04A6.75 6.75 0 0 0 5 12v1h2c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v4c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59Z" />
    </svg>
  )
}

/** ic-person-filled */
function ContactGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 12c-1.1 0-2.04-.4-2.82-1.18A3.85 3.85 0 0 1 8 8c0-1.1.4-2.04 1.18-2.83A3.85 3.85 0 0 1 12 4c1.1 0 2.04.4 2.82 1.17A3.85 3.85 0 0 1 16 8c0 1.1-.4 2.04-1.18 2.82A3.85 3.85 0 0 1 12 12Zm-6 8c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41v-.8c0-.57.15-1.09.44-1.56a2.9 2.9 0 0 1 1.16-1.09 13.76 13.76 0 0 1 9.65-1.16c1.07.26 2.12.64 3.15 1.16.48.25.87.61 1.16 1.09.3.47.44 1 .44 1.56v.8c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H6Z" />
    </svg>
  )
}

/** ic-poll */
function PollGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4 18c0-.55.2-1.02.59-1.41.39-.4.86-.59 1.41-.59h3c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41 0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H6c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41Zm0-6c0-.55.2-1.02.59-1.41.39-.4.86-.59 1.41-.59h12c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41 0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H6c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41Zm0-6c0-.55.2-1.02.59-1.41C4.98 4.19 5.45 4 6 4h7c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41 0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H6c-.55 0-1.02-.2-1.41-.59C4.19 7.02 4 6.55 4 6Z" />
    </svg>
  )
}

/** ic-calendar-month-filled */
function EventGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M5 22c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6c0-.55.2-1.02.59-1.41C3.98 4.19 4.45 4 5 4h1V3c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71v1h8V3c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71v1h1c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v14c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H5Zm0-2h14V10H5v10Zm7-6a.97.97 0 0 1-.71-.29A.97.97 0 0 1 11 13c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 12 14Zm-4 0a.97.97 0 0 1-.71-.29A.97.97 0 0 1 7 13c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 8 14Zm8 0a.97.97 0 0 1-.71-.29A.97.97 0 0 1 15 13c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 16 14Zm-4 4a.97.97 0 0 1-.71-.29A.97.97 0 0 1 11 17c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 12 18Zm-4 0a.97.97 0 0 1-.71-.29A.97.97 0 0 1 7 17c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 8 18Zm8 0a.97.97 0 0 1-.71-.29A.97.97 0 0 1 15 17c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 16 18Z" />
    </svg>
  )
}

/** ic-sticker-plus-create-filled */
function StickerGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path fillRule="evenodd" clipRule="evenodd" d="M9.27 2A7.27 7.27 0 0 0 2 9.27v5.46A7.27 7.27 0 0 0 9.27 22h3.96c.73 0 1.31-.6 1.3-1.33L14.5 20v-.34c0-2.84 2.3-5.14 5.15-5.14h1.2c.59 0 1.07-.44 1.14-1.01V9.27A7.27 7.27 0 0 0 14.73 2H9.27ZM11 16v-3H8a.97.97 0 0 1-.71-.29A.97.97 0 0 1 7 12c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29h3V8c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71v3h3c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 16 13h-3v3c0 .28-.1.52-.29.71A.94.94 0 0 1 12 17a.97.97 0 0 1-.71-.29A.97.97 0 0 1 11 16Z" />
      <path d="M18.98 19.86c-.8.87-1.82 1.5-2.92 1.84.11-.33.18-.69.17-1.06l-.02-.66v-.32c0-1.9 1.55-3.44 3.45-3.44h1.2a3 3 0 0 0 .74-.1 7.27 7.27 0 0 1-1.54 2.58l-1.08 1.16Z" />
    </svg>
  )
}

/**
 * pix-logo. The capture also draws a #86A3B3 circle behind it, but the web
 * client hides that rect (opacity 0) and fills the mark with
 * --WDS-secondary-positive, so only the green logo shows.
 */
function PixGlyph({ className }: { className?: string }) {
  return (
    // The mark spans ~8.8–23.2 of the 32px canvas: crop to it (plus the
    // 24px icons' margin) so it renders as large as its neighbours.
    <svg viewBox="7.75 7.75 16.5 16.5" className={className} fill="none" aria-hidden>
      <path fill="currentColor" d="M20.03 19.82a2.1 2.1 0 0 1-1.5-.62l-2.16-2.16a.41.41 0 0 0-.56 0l-2.17 2.16a2.1 2.1 0 0 1-1.5.62h-.42l2.74 2.74a2.19 2.19 0 0 0 3.1 0l2.73-2.74h-.26Zm-7.89-7.64a2.1 2.1 0 0 1 1.5.62l2.17 2.16a.4.4 0 0 0 .56 0l2.16-2.16a2.1 2.1 0 0 1 1.5-.62h.26l-2.74-2.74a2.19 2.19 0 0 0-3.1 0l-2.73 2.74h.42Z" />
      <path fill="currentColor" d="M22.56 14.45 20.9 12.8a.32.32 0 0 1-.12.02h-.75c-.4 0-.77.16-1.05.43l-2.16 2.16a1.04 1.04 0 0 1-1.46 0l-2.17-2.17a1.49 1.49 0 0 0-1.05-.43h-.92c-.04 0-.08 0-.11-.02l-1.67 1.66a2.19 2.19 0 0 0 0 3.1l1.66 1.66a.31.31 0 0 1 .12-.02h.92c.4 0 .77-.16 1.05-.43l2.17-2.17c.39-.4 1.07-.4 1.46 0l2.16 2.16c.28.27.66.43 1.05.43h.75c.04 0 .08 0 .12.02l1.66-1.65a2.19 2.19 0 0 0 0-3.1" />
    </svg>
  )
}

export { AttachMenu }
