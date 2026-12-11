"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-4", className)}
      {...props}
    />
  )
}

/** WDS radio: 20px ring in outline-default, accent ring + dot when checked. */
function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-wa-outline transition-colors outline-none",
        "data-[state=checked]:border-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-2.5 rounded-full bg-primary data-[state=checked]:animate-in data-[state=checked]:zoom-in-50"
      />
    </RadioGroupPrimitive.Item>
  )
}

/**
 * Full-row radio option (WAWebPrivacyVisibilityOption): 20px/16px padding,
 * 12px radius, surface-highlight on hover, round check (WAWebCheckBoxRound)
 * and an optional Body2 description. Used by the privacy visibility drawers
 * ("Everyone", "My contacts", "My contacts except…", "Nobody").
 */
function VisibilityOption({
  className,
  title,
  description,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, "title" | "children"> & {
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="visibility-option"
      className={cn(
        "group/vis box-border flex w-full cursor-pointer items-center gap-5 rounded-xl px-4 py-5 text-start outline-none transition-colors hover:bg-wa-highlight",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-wa-outline transition-colors group-data-[state=checked]/vis:border-primary group-data-[state=checked]/vis:bg-primary">
        <svg viewBox="0 0 24 24" className="size-3.5 text-primary-foreground opacity-0 transition-opacity group-data-[state=checked]/vis:opacity-100" aria-hidden>
          <path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 12-12-1.4-1.4z" fill="currentColor" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-base leading-5">{title}</span>
        {description && <span className="text-sm text-muted-foreground">{description}</span>}
      </span>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem, VisibilityOption }
