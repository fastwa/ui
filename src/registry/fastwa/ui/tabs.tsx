"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list flex items-center", {
  variants: {
    variant: {
      /** Full-width underline tabs (media / docs / links in contact info). */
      underline: "w-full border-b",
      /** Pill segmented control. */
      pill: "w-fit gap-1 rounded-full bg-wa-highlight p-1",
      /** Icon tabs (emoji categories). */
      icon: "w-full justify-between border-b",
    },
  },
  defaultVariants: { variant: "underline" },
})

function TabsList({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant ?? "underline"}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        // underline
        "group-data-[variant=underline]/tabs-list:h-12 group-data-[variant=underline]/tabs-list:flex-1 group-data-[variant=underline]/tabs-list:hover:bg-wa-highlight",
        "group-data-[variant=underline]/tabs-list:after:absolute group-data-[variant=underline]/tabs-list:after:inset-x-0 group-data-[variant=underline]/tabs-list:after:bottom-0 group-data-[variant=underline]/tabs-list:after:h-[3px] group-data-[variant=underline]/tabs-list:after:origin-center group-data-[variant=underline]/tabs-list:after:scale-x-0 group-data-[variant=underline]/tabs-list:after:bg-primary group-data-[variant=underline]/tabs-list:after:transition-transform",
        "group-data-[variant=underline]/tabs-list:data-[state=active]:text-wa-action-emphasized group-data-[variant=underline]/tabs-list:data-[state=active]:after:scale-x-100",
        // icon
        "group-data-[variant=icon]/tabs-list:h-11 group-data-[variant=icon]/tabs-list:flex-1 group-data-[variant=icon]/tabs-list:hover:text-foreground",
        "group-data-[variant=icon]/tabs-list:after:absolute group-data-[variant=icon]/tabs-list:after:inset-x-1 group-data-[variant=icon]/tabs-list:after:bottom-0 group-data-[variant=icon]/tabs-list:after:h-1 group-data-[variant=icon]/tabs-list:after:rounded-t-full group-data-[variant=icon]/tabs-list:after:bg-primary group-data-[variant=icon]/tabs-list:after:opacity-0",
        "group-data-[variant=icon]/tabs-list:data-[state=active]:text-wa-action-emphasized group-data-[variant=icon]/tabs-list:data-[state=active]:after:opacity-100",
        // pill
        "group-data-[variant=pill]/tabs-list:h-8 group-data-[variant=pill]/tabs-list:rounded-full group-data-[variant=pill]/tabs-list:px-4",
        "group-data-[variant=pill]/tabs-list:data-[state=active]:bg-background group-data-[variant=pill]/tabs-list:data-[state=active]:text-foreground group-data-[variant=pill]/tabs-list:data-[state=active]:shadow-wa-bubble",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
