import * as React from "react"

import { cn } from "@/lib/utils"

import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { Shortcut } from "@/registry/fastwa/ui/kbd"

type Mod = "mod" | "ctrl" | "alt" | "shift" | "super"
export type ShortcutEntry = { label: string; modifiers?: Mod[]; keys: string[] }

const DEFAULT_SHORTCUTS: ShortcutEntry[] = [
  { label: "Mark as unread", modifiers: ["ctrl", "alt", "shift"], keys: ["U"] },
  { label: "Mute", modifiers: ["ctrl", "alt", "shift"], keys: ["M"] },
  { label: "Archive chat", modifiers: ["ctrl", "alt", "shift"], keys: ["E"] },
  { label: "Delete chat", modifiers: ["ctrl", "alt"], keys: ["Backspace"] },
  { label: "Pin chat", modifiers: ["ctrl", "alt", "shift"], keys: ["P"] },
  { label: "Search", modifiers: ["ctrl", "alt"], keys: ["/"] },
  { label: "Search chat", modifiers: ["ctrl", "alt", "shift"], keys: ["F"] },
  { label: "New chat", modifiers: ["ctrl", "alt"], keys: ["N"] },
  { label: "Next chat", modifiers: ["ctrl", "alt"], keys: ["Tab"] },
  {
    label: "Previous chat",
    modifiers: ["ctrl", "alt", "shift"],
    keys: ["Tab"],
  },
  { label: "Close chat", keys: ["Escape"] },
  { label: "New group", modifiers: ["ctrl", "alt", "shift"], keys: ["N"] },
  { label: "Profile and About", modifiers: ["ctrl", "alt"], keys: ["P"] },
  {
    label: "Increase speed of selected voice message",
    modifiers: ["shift"],
    keys: ["."],
  },
  {
    label: "Decrease speed of selected voice message",
    modifiers: ["shift"],
    keys: [","],
  },
  { label: "Settings", modifiers: ["ctrl", "alt"], keys: [","] },
  { label: "Emoji panel", modifiers: ["ctrl", "alt"], keys: ["E"] },
  { label: "GIF panel", modifiers: ["ctrl", "alt"], keys: ["G"] },
  { label: "Sticker panel", modifiers: ["ctrl", "alt"], keys: ["S"] },
]

/** "Keyboard shortcuts" dialog: two-column list of label + Shortcut. */
function ShortcutsDialog({
  open,
  onOpenChange,
  shortcuts = DEFAULT_SHORTCUTS,
  platform = "windows",
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, "children"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  shortcuts?: ShortcutEntry[]
  platform?: "mac" | "windows"
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="shortcuts-dialog"
        className={cn("sm:max-w-[760px]", className)}
        {...props}
      >
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
        </DialogHeader>
        <div className="grid max-h-[60vh] grid-cols-1 gap-x-10 gap-y-4 overflow-y-auto pr-1 sm:grid-cols-2">
          {shortcuts.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <span>{s.label}</span>
              <Shortcut
                modifiers={s.modifiers}
                keys={s.keys}
                platform={platform}
              />
            </div>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>OK</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { ShortcutsDialog, DEFAULT_SHORTCUTS }
