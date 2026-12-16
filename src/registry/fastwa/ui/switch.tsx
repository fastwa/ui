"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        // Pointer metrics: 40×24 track, 12px knob off, 16px knob on.
        "peer group/switch relative inline-block h-6 w-10 shrink-0 cursor-pointer rounded-2xl outline-none",
        "data-[state=unchecked]:bg-wa-surface-emphasized data-[state=unchecked]:shadow-[inset_0_0_0_2px_var(--wa-outline)] data-[state=checked]:bg-primary",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] hover:data-[state=unchecked]:after:bg-wa-outline/10 hover:data-[state=checked]:after:bg-black/10",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "disabled:cursor-not-allowed disabled:opacity-[0.38] disabled:grayscale",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none absolute rounded-full transition-[left,top,width,height] duration-200 ease-out motion-reduce:transition-none data-[state=checked]:top-1 data-[state=checked]:left-5 data-[state=checked]:size-4 data-[state=checked]:bg-primary-foreground data-[state=unchecked]:top-1.5 data-[state=unchecked]:left-1.5 data-[state=unchecked]:size-3 data-[state=unchecked]:bg-wa-outline group-active/switch:data-[state=checked]:left-4 group-active/switch:data-[state=checked]:w-5 group-active/switch:data-[state=unchecked]:w-3.5"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
