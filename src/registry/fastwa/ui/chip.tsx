"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive, Slot } from "radix-ui"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Filter chips ("All", "Unread", "Favorites", "Groups").
 * Selected chips use components-filter-surface-selected + accent-emphasized.
 */
const chipVariants = cva([
  "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-3 has-[>svg:first-child]:pl-2 has-[>svg:last-child]:pr-1 text-sm font-medium whitespace-nowrap select-none",
  "text-muted-foreground ring-1 ring-input ring-inset transition-transform duration-[120ms] ease-wa-press active:scale-[0.96] motion-reduce:active:scale-100",
  "hover:bg-wa-highlight",
  "data-[state=on]:bg-wa-filter-selected data-[state=on]:text-wa-accent-emphasized data-[state=on]:ring-transparent",
  "aria-pressed:bg-wa-filter-selected aria-pressed:text-wa-accent-emphasized aria-pressed:ring-transparent",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "disabled:pointer-events-none disabled:opacity-[0.38]",
  "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 [&_svg]:shrink-0",
])

/** Standalone toggleable chip. */
function Chip({
  className,
  selected,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="chip"
      aria-pressed={selected}
      className={cn(chipVariants(), className)}
      {...props}
    />
  )
}

/** Single-select row of chips (the chat list filter bar). */
function ChipGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="chip-group"
      className={cn(
        "flex items-center gap-2 overflow-x-auto [scrollbar-width:none]",
        className
      )}
      {...props}
    />
  )
}

function ChipGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="chip-group-item"
      className={cn(chipVariants(), className)}
      {...props}
    />
  )
}

export { Chip, ChipGroup, ChipGroupItem, chipVariants }
