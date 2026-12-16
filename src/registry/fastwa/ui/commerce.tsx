"use client"

import * as React from "react"
import {
  IcAdd,
  IcCheckCircleFilled,
  IcImage,
  IcRemove,
  IcVisibilityOff,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"

/** Product photo: 48, 72 (cart) or 80px (catalogue list). */
function ProductCatalogProductThumb({
  className,
  src,
  alt = "",
  size = "md",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  src?: string
  alt?: string
  size?: "sm" | "md" | "lg"
}) {
  return (
    <div
      data-slot="product-catalog-product-thumb"
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden bg-wa-surface-emphasized text-wa-disabled",
        {
          sm: "size-12 rounded-lg",
          md: "size-[72px] rounded-xl",
          lg: "size-20 rounded-[13px]",
        }[size],
        className
      )}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <IcImage aria-hidden className="size-1/3" />
      )}
    </div>
  )
}

/** Catalogue / cart row: photo, name, two-line description, price and a trailing slot. */
function ProductCatalogListItem({
  className,
  image,
  name,
  description,
  price,
  originalPrice,
  availability,
  hidden = false,
  onSelect,
  trailing,
  thumbSize = "lg",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  image?: string
  name: string
  description?: React.ReactNode
  price?: React.ReactNode
  originalPrice?: React.ReactNode
  /** "Out of stock": shown after the price. */
  availability?: React.ReactNode
  /** Only the owner sees hidden items. */
  hidden?: boolean
  onSelect?: () => void
  trailing?: React.ReactNode
  thumbSize?: "sm" | "md" | "lg"
}) {
  return (
    <div
      data-slot="product-catalog-list-item"
      className={cn(
        "relative flex items-center gap-4 rounded-2xl px-3 py-2",
        onSelect && "hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <ProductCatalogProductThumb
        src={image}
        size={thumbSize}
        className={cn(hidden && "opacity-40")}
      />
      <div className={cn("min-w-0 flex-1", hidden && "opacity-60")}>
        {onSelect ? (
          // The stretched ::after makes the whole row clickable without nesting buttons.
          <button
            type="button"
            onClick={onSelect}
            className="block max-w-full cursor-pointer truncate text-start text-base leading-6 outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
          >
            {name}
          </button>
        ) : (
          <div className="truncate text-base leading-6">{name}</div>
        )}
        {description && (
          <div className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </div>
        )}
        <div className="flex items-center gap-1.5 text-sm">
          {hidden && (
            <>
              <IcVisibilityOff aria-hidden className="size-4" />
              <span>Item is hidden</span>
            </>
          )}
          {!hidden && price != null && (
            <span className="font-medium">{price}</span>
          )}
          {!hidden && originalPrice != null && (
            <s className="text-muted-foreground">{originalPrice}</s>
          )}
          {!hidden && availability != null && (
            <span className="text-muted-foreground">
              {price != null && "• "}
              {availability}
            </span>
          )}
        </div>
      </div>
      {trailing && <div className="relative z-10 shrink-0">{trailing}</div>}
    </div>
  )
}

/** "Add" button that becomes − 1 +. */
function CartQuantityControls({
  className,
  value,
  onValueChange,
  max = 99,
  addLabel = "Add to cart",
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value: number
  onValueChange: (value: number) => void
  max?: number
  addLabel?: string
}) {
  if (value <= 0)
    return (
      <Button
        size="icon-sm"
        variant="tonal"
        aria-label={addLabel}
        onClick={() => onValueChange(1)}
        className={className}
      >
        <IcAdd />
      </Button>
    )
  return (
    <div
      role="group"
      data-slot="cart-quantity-controls"
      aria-label="Items in cart"
      className={cn(
        "inline-flex items-center rounded-full ring-1 ring-input ring-inset",
        className
      )}
      {...props}
    >
      <Button
        size="icon-sm"
        variant="borderless"
        aria-label="Decrease quantity"
        onClick={() => onValueChange(value - 1)}
      >
        <IcRemove />
      </Button>
      <output
        aria-live="polite"
        className="min-w-6 text-center text-sm font-medium tabular-nums"
      >
        {value}
      </output>
      <Button
        size="icon-sm"
        variant="borderless"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onValueChange(value + 1)}
      >
        <IcAdd />
      </Button>
    </div>
  )
}

/** Cart / order bubble header: photo, "2 items" and the estimated total. */
function OrderMessage({
  className,
  image,
  itemCount,
  total,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  image?: string
  itemCount: number
  total: React.ReactNode
}) {
  return (
    <div className="p-[3px] pb-0">
      <button
        type="button"
        data-slot="order-message"
        onClick={onClick}
        className={cn(
          "flex w-full cursor-pointer items-center gap-3 rounded-md bg-wa-bubble-overlay p-2 text-start outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          className
        )}
        {...props}
      >
        <ProductCatalogProductThumb src={image} size="sm" />
        <span className="flex min-w-0 flex-col">
          <span className="text-[15px] leading-5 font-medium">
            {itemCount === 1 ? "1 item" : `${itemCount} items`}
          </span>
          <span className="text-[13px] text-muted-foreground">
            {total} (estimated total)
          </span>
        </span>
      </button>
    </div>
  )
}

/**
 * Order details card on top of an interactive message
 *: id, item, "Pay with" and total, split by
 * dashed rules.
 */
function OrderDetails({
  className,
  orderId,
  paid = false,
  image,
  name,
  quantity = 1,
  itemCount = 1,
  payWith,
  total,
  ...props
}: React.ComponentProps<"div"> & {
  orderId: string
  paid?: boolean
  image?: string
  name: React.ReactNode
  quantity?: number
  /** Distinct items; above 1 replaces "Quantity". */
  itemCount?: number
  /** Accepted methods: "Pix", card logos… */
  payWith?: React.ReactNode
  total: React.ReactNode
}) {
  const rule = "border-t border-dashed border-foreground/10"
  return (
    <div className="p-[3px] pb-0">
      <div
        data-slot="order-details"
        className={cn("rounded-md bg-wa-bubble-overlay px-3 py-2", className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-2 text-xs leading-4 font-medium text-muted-foreground uppercase">
          <span className="truncate">Order {orderId}</span>
          {paid && (
            <span className="flex shrink-0 items-center gap-1">
              <IcCheckCircleFilled
                aria-hidden
                className="size-3 text-primary"
              />{" "}
              Paid
            </span>
          )}
        </div>
        <div className={cn(rule, "mt-1 mb-2")} />
        <div className="flex items-center gap-2">
          {image && <ProductCatalogProductThumb src={image} size="sm" />}
          <div className="min-w-0">
            <div className="truncate">{name}</div>
            <div className="text-muted-foreground">
              {itemCount > 1 ? `${itemCount} items` : `Quantity: ${quantity}`}
            </div>
          </div>
        </div>
        {payWith && (
          <>
            <div className={cn(rule, "my-2")} />
            <div className="flex items-center justify-between gap-2">
              <span>Pay with</span>
              <span className="flex items-center gap-1">{payWith}</span>
            </div>
          </>
        )}
        <div className={cn(rule, "my-2")} />
        <div className="flex items-center justify-between gap-2 text-base leading-6">
          <span>Total</span>
          <span className="font-semibold">{total}</span>
        </div>
      </div>
    </div>
  )
}

const paymentStatuses = {
  pending: ["Pending", "text-muted-foreground"],
  processing: ["Processing", "text-muted-foreground"],
  "in-review": ["In review", "text-muted-foreground"],
  completed: ["Completed", "text-wa-positive"],
  failed: ["Failed", "text-destructive"],
  expired: ["Expired", "text-destructive"],
  declined: ["Declined", "text-destructive"],
  canceled: ["Canceled", "text-destructive"],
} as const

type PaymentStatusValue = keyof typeof paymentStatuses

/** Payment state next to an amount. */
function PaymentStatus({
  className,
  status,
  expiresIn,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  status: PaymentStatusValue
  /** Pending only: "2 hours", "less than 1 minute". */
  expiresIn?: string
}) {
  const [label, color] = paymentStatuses[status]
  return (
    <span
      data-slot="payment-status"
      className={cn("text-sm font-medium", color, className)}
      {...props}
    >
      {label}
      {status === "pending" && expiresIn && ` (expires in ${expiresIn})`}
    </span>
  )
}

/** Receipt lines: subtotal, discount, shipping, tax and an emphasised total. */
function OrderSummary({
  className,
  lines,
  total,
  ...props
}: React.ComponentProps<"dl"> & {
  lines: { label: string; value: React.ReactNode }[]
  total: React.ReactNode
}) {
  return (
    <dl
      data-slot="order-summary"
      className={cn("flex flex-col gap-2 text-sm", className)}
      {...props}
    >
      {lines.map((l) => (
        <div
          key={l.label}
          className="flex justify-between gap-4 text-muted-foreground"
        >
          <dt>{l.label}</dt>
          <dd>{l.value}</dd>
        </div>
      ))}
      <div className="flex justify-between gap-4 border-t pt-2 text-base">
        <dt>Total</dt>
        <dd className="font-semibold">{total}</dd>
      </div>
    </dl>
  )
}

type OrderStatusContextValue = {
  current?: string
  status: string
  onStatusChange: (status: string) => void
  note: string
  onNoteChange: (note: string) => void
  statuses: string[]
}

const OrderStatusContext = React.createContext<OrderStatusContextValue | null>(
  null
)

function useOrderStatus() {
  const context = React.useContext(OrderStatusContext)
  if (!context)
    throw new Error(
      "OrderStatus parts must be used in an <OrderStatusUpdateDrawer>"
    )
  return context
}

/**
 * "Update order status" form.
 *
 * Pass the parts as children to arrange it yourself.
 */
function OrderStatusUpdateDrawer({
  className,
  current,
  status,
  onStatusChange,
  note,
  onNoteChange,
  statuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Completed",
    "Canceled",
  ],
  onSubmit,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  /** Status the order has now. */
  current?: string
  /** Status picked in the form. */
  status: string
  onStatusChange: (status: string) => void
  note: string
  onNoteChange: (note: string) => void
  statuses?: string[]
  onSubmit: (update: { status: string; note: string }) => void
}) {
  return (
    <OrderStatusContext
      value={{ current, status, onStatusChange, note, onNoteChange, statuses }}
    >
      <form
        data-slot="order-status-update-drawer"
        className={cn("flex flex-col gap-4", className)}
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit({ status, note })
        }}
        {...props}
      >
        {children ?? (
          <>
            <OrderStatusOptions />
            <label className="flex flex-col gap-2 border-t pt-4 text-sm">
              Note
              <OrderStatusNote />
            </label>
            {status === current && !note && (
              <p role="status" className="text-sm text-muted-foreground">
                This order is already marked as {current}.
              </p>
            )}
            <OrderStatusSubmit className="self-end" />
          </>
        )}
      </form>
    </OrderStatusContext>
  )
}

function OrderStatusOptions(
  props: Omit<React.ComponentProps<typeof RadioGroup>, "value" | "children">
) {
  const { status, onStatusChange, statuses } = useOrderStatus()
  const id = React.useId()
  return (
    <RadioGroup
      aria-label="Order status"
      {...props}
      value={status}
      onValueChange={(next) => {
        props.onValueChange?.(next)
        onStatusChange(next)
      }}
    >
      {statuses.map((s) => (
        <label
          key={s}
          htmlFor={`${id}-${s}`}
          className="flex cursor-pointer items-center gap-4 text-base"
        >
          <RadioGroupItem id={`${id}-${s}`} value={s} />
          {s}
        </label>
      ))}
    </RadioGroup>
  )
}

function OrderStatusNote({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue">) {
  const { note, onNoteChange } = useOrderStatus()
  return (
    <textarea
      data-slot="order-status-note"
      rows={3}
      className={cn(
        "resize-none rounded-xl bg-transparent px-3 py-2.5 caret-primary ring-1 ring-wa-outline outline-none ring-inset focus:ring-2 focus:ring-ring",
        className
      )}
      {...props}
      value={note}
      onChange={(e) => {
        onChange?.(e)
        onNoteChange(e.target.value)
      }}
    />
  )
}

/** Disabled while there is nothing to update. */
function OrderStatusSubmit({
  children = "Send update",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { status, current, note } = useOrderStatus()
  return (
    <Button type="submit" disabled={status === current && !note} {...props}>
      {children}
    </Button>
  )
}

export {
  ProductCatalogProductThumb,
  ProductCatalogListItem,
  CartQuantityControls,
  OrderMessage,
  OrderDetails,
  OrderSummary,
  OrderStatusUpdateDrawer,
  PaymentStatus,
  type PaymentStatusValue,
  useOrderStatus,
  OrderStatusOptions,
  OrderStatusNote,
  OrderStatusSubmit,
}
