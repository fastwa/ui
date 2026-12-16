import * as React from "react"
import { Slot } from "radix-ui"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Settings / contact-info list cells (WDS list cell: min-height 52px,
 * horizontal padding 16px, 12px corner radius when inset).
 */
function List({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="list"
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

function ListSection({
  className,
  title,
  action,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <section
      data-slot="list-section"
      className={cn("flex flex-col py-2", className)}
      {...props}
    >
      {(title || action) && (
        <div className="flex h-10 items-center justify-between px-6 text-sm text-muted-foreground">
          <span>{title}</span>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

function ListItem({
  className,
  asChild = false,
  destructive = false,
  interactive = true,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  destructive?: boolean
  interactive?: boolean
}) {
  const Comp = (
    asChild ? Slot.Root : interactive ? "button" : "div"
  ) as "button"
  return (
    <Comp
      role="listitem"
      data-slot="list-item"
      data-destructive={destructive || undefined}
      title={props.disabled ? "Disabled drawer item" : props.title}
      className={cn(
        "group/list-item mx-2 flex min-h-[52px] w-[calc(100%-1rem)] items-center gap-4 rounded-xl px-4 py-3 text-left outline-none",
        interactive &&
          "cursor-pointer transition-colors hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        "data-[destructive]:text-wa-negative-emphasized",
        className
      )}
      {...(!asChild && interactive ? { type: "button" as const } : {})}
      {...props}
    />
  )
}

const listItemIconVariants = cva(
  "flex shrink-0 items-center justify-center [&_svg]:size-6",
  {
    variants: {
      variant: {
        default:
          "size-6 text-muted-foreground group-data-[destructive]/list-item:text-wa-negative-emphasized",
        primary: "size-12 rounded-full bg-primary text-primary-foreground",
        muted: "size-12 rounded-full bg-wa-wash text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function ListItemIcon({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof listItemIconVariants>) {
  return (
    <span
      data-slot="list-item-icon"
      data-variant={variant ?? "default"}
      className={cn(listItemIconVariants({ variant }), className)}
      {...props}
    />
  )
}

function ListItemContent({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-content"
      className={cn("flex min-w-0 flex-1 flex-col", className)}
      {...props}
    />
  )
}

function ListItemTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-title"
      className={cn("truncate text-base leading-[21px]", className)}
      {...props}
    />
  )
}

function ListItemDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ListItemTrailing({
  className,
  chevron = false,
  children,
  ...props
}: React.ComponentProps<"span"> & { chevron?: boolean }) {
  return (
    <span
      data-slot="list-item-trailing"
      className={cn(
        "flex shrink-0 items-center gap-2 text-sm text-muted-foreground [&_svg]:size-5",
        className
      )}
      {...props}
    >
      {children}
      {chevron && <IcChevronRight />}
    </span>
  )
}

export {
  List,
  ListSection,
  ListItem,
  ListItemIcon,
  ListItemContent,
  ListItemTitle,
  ListItemDescription,
  ListItemTrailing,
  listItemIconVariants,
}
