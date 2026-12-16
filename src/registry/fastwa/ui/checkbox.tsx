"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcRemove } from "@/registry/fastwa/icons/ic-remove"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  shape = "square",
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  /** "circle" is the selection style used in chat/contact pickers. */
  shape?: "square" | "circle"
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox size-[18px] shrink-0 cursor-pointer border-2 border-wa-outline bg-transparent transition-colors outline-none",
        shape === "circle" ? "size-[22px] rounded-full" : "rounded-[4px]",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-[0.38] disabled:grayscale",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current"
      >
        <IcCheck className="size-[18px] shrink-0 group-data-[state=indeterminate]/checkbox:hidden" />
        <IcRemove className="hidden size-[18px] shrink-0 group-data-[state=indeterminate]/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
