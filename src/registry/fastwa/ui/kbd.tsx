import * as React from "react"

import { cn } from "@/lib/utils"

type Modifier = "mod" | "ctrl" | "alt" | "shift" | "super"
type Platform = "mac" | "windows"

const labels: Record<Platform, Record<Modifier, string>> = {
  mac: { mod: "⌘", ctrl: "⌃", alt: "⌥", shift: "⇧", super: "⌘" },
  windows: { mod: "Ctrl", ctrl: "Ctrl", alt: "Alt", shift: "Shift", super: "Win" },
}

/** Single key cap (WDSShortcut container: surface-highlight, 6px radius). */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-wa-highlight px-1 font-sans text-xs font-medium text-muted-foreground [word-break:keep-all]",
        "in-data-[slot=tooltip-content]:bg-transparent in-data-[slot=tooltip-content]:px-0 in-data-[slot=tooltip-content]:text-current",
        className
      )}
      {...props}
    />
  )
}

/**
 * Keyboard shortcut. Windows joins with "+" ("Ctrl+Alt+N");
 * mac uses glyphs with letter spacing ("⌘⌥N").
 */
function Shortcut({
  className,
  modifiers = [],
  keys,
  platform = "windows",
  ...props
}: React.ComponentProps<"kbd"> & {
  modifiers?: Modifier[]
  keys: string[]
  platform?: Platform
}) {
  const parts = [...modifiers.map((m) => labels[platform][m]), ...keys]
  const text =
    platform === "windows" ? parts.join("+") : parts.join("")
  return (
    <Kbd
      data-slot="shortcut"
      className={cn(platform === "mac" && "tracking-[2px]", className)}
      {...props}
    >
      {text}
    </Kbd>
  )
}

export { Kbd, Shortcut }
