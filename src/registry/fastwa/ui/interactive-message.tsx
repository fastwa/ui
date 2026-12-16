"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcChevronLeft } from "@/registry/fastwa/icons/ic-chevron-left"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcFormatListBulleted } from "@/registry/fastwa/icons/ic-format-list-bulleted"
import { IcOpenInNew } from "@/registry/fastwa/icons/ic-open-in-new"
import { IcReply } from "@/registry/fastwa/icons/ic-reply"
import { IcStore } from "@/registry/fastwa/icons/ic-store"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { MessageBubble, MessageMeta } from "@/registry/fastwa/ui/message-bubble"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import type { MessageStatusValue } from "@/registry/fastwa/ui/message-status"

/**
 * Template, button, list and carousel messages:
 * a 336px bubble with an optional header, body, footer and a vertical stack of
 * actions separated by 1px dividers.
 */
function InteractiveMessage({
  className,
  ...props
}: React.ComponentProps<typeof MessageBubble>) {
  return (
    <MessageBubble
      data-slot="interactive-message"
      className={cn("w-[336px] max-w-full", className)}
      {...props}
    />
  )
}

/** Title and / or media on top of the body. `children` is the media. */
function InteractiveHeader({
  className,
  title,
  subtitle,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  subtitle?: React.ReactNode
}) {
  return (
    <div data-slot="interactive-header" className={className} {...props}>
      {children && (
        <div className="p-[3px] pb-0 [&>*]:overflow-hidden [&>*]:rounded-md [&_img]:block [&_img]:w-full [&_img]:object-cover">
          {children}
        </div>
      )}
      {(title || subtitle) && (
        <div className="px-[9px] pt-1.5 break-words whitespace-pre-wrap">
          {title && (
            <div className="text-[15px] leading-5 font-medium">{title}</div>
          )}
          {subtitle && <div className="text-muted-foreground">{subtitle}</div>}
        </div>
      )}
    </div>
  )
}

/** Body text, 13px footer and the time + ticks. */
function InteractiveBody({
  className,
  footer,
  time,
  status,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  footer?: React.ReactNode
  time?: React.ReactNode
  status?: MessageStatusValue
}) {
  return (
    <div
      data-slot="interactive-body"
      className={cn(
        "px-[9px] pt-1.5 pb-2 break-words whitespace-pre-wrap",
        className
      )}
      {...props}
    >
      {children}
      {(footer || time != null) && (
        <div className="mt-1.5 flex items-end justify-between gap-3">
          <div className="min-w-0 text-[13px] leading-[1.3] text-muted-foreground">
            {footer}
          </div>
          {time != null && (
            <MessageMeta
              className="-mr-0.5 -mb-[5px] shrink-0"
              time={time}
              status={status}
            />
          )}
        </div>
      )}
    </div>
  )
}

/** Vertical stack of actions under the body. */
function MessageBubbleActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="message-bubble-actions"
      className={cn(
        "flex flex-col divide-y divide-border border-t border-border",
        className
      )}
      {...props}
    />
  )
}

const actionIcons = {
  reply: IcReply,
  url: IcOpenInNew,
  call: IcCall,
  copy: IcContentCopy,
  list: IcFormatListBulleted,
  /** The web client draws flow buttons without an icon. */
  flow: null,
  catalog: IcStore,
}

type MessageBubbleActionKind = keyof typeof actionIcons

/**
 * One action. As in the web client it has no hover or pressed background; a
 * quick reply that was already sent is `disabled`, which turns it gray.
 * `kind="reply"` adds the reply icon of interactive messages: leave `kind` out
 * for template quick replies, which have none.
 */
function MessageBubbleAction({
  className,
  kind,
  icon,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  kind?: MessageBubbleActionKind
  /** Replaces the icon that comes with `kind`. */
  icon?: React.ReactNode
  /** Renders your element instead of a button, e.g. a router link. */
  asChild?: boolean
}) {
  const Icon = kind ? actionIcons[kind] : null
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      {...(!asChild && { type: "button" as const })}
      data-slot="message-bubble-action"
      data-kind={kind}
      className={cn(
        "flex min-h-11 w-full cursor-pointer items-center justify-center gap-[5px] px-3 py-2 text-sm leading-5 font-[545] text-wa-action-emphasized outline-none last:rounded-b-lg",
        "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-wa-action-emphasized",
        "disabled:cursor-default disabled:text-muted-foreground",
        "[&_svg]:size-5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {icon ?? (Icon && <Icon aria-hidden />)}
      <Slot.Slottable child={children}>
        {(label) => <span className="min-w-0 truncate">{label}</span>}
      </Slot.Slottable>
    </Comp>
  )
}

/** Opens a link, e.g. "Visit website" or "View product". */
function MessageBubbleLinkAction({
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <MessageBubbleAction asChild kind="url">
      <a target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    </MessageBubbleAction>
  )
}

/**
 * Copies an OTP, coupon, Pix key or boleto code and confirms it in place.
 * `useCopy` does the copying: `const { copied, copy } = useCopy()`.
 */
function MessageBubbleCopyAction({
  copied,
  copiedLabel = "Copied",
  children = "Copy code",
  ...props
}: Omit<
  React.ComponentProps<typeof MessageBubbleAction>,
  "kind" | "icon" | "asChild"
> & {
  copied: boolean
  copiedLabel?: React.ReactNode
}) {
  return (
    <MessageBubbleAction
      kind="copy"
      icon={copied ? <IcCheck aria-hidden /> : undefined}
      {...props}
    >
      <span aria-live="polite">{copied ? copiedLabel : children}</span>
    </MessageBubbleAction>
  )
}

/** Copies text and reports `copied` for two seconds. `copy` resolves to `false` when the clipboard refuses. */
function useCopy() {
  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(id)
  }, [copied])
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      return true
    } catch {
      return false
    }
  }
  return { copied, copy }
}

type ListMsgSection = {
  title?: string
  rows: { id: string; title: string; description?: string }[]
}

/** Options of a list message: one choice across sections, then Send. */
function ListMsgModal({
  open,
  onOpenChange,
  title,
  sections,
  value,
  onValueChange,
  onSend,
  sendLabel = "Send",
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: React.ReactNode
  sections: ListMsgSection[]
  /** Id of the chosen row, empty for none. */
  value: string
  onValueChange: (rowId: string) => void
  onSend: (rowId: string) => void
  sendLabel?: React.ReactNode
}) {
  const name = React.useId()
  const change = (next: boolean) => {
    if (!next) onValueChange("")
    onOpenChange(next)
  }
  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent
        size="md"
        showCloseButton
        aria-describedby={undefined}
        className="flex max-h-[min(640px,90vh)] flex-col gap-0 p-0"
      >
        <DialogHeader className="p-6 pr-16 pb-4">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <RadioGroup
          value={value}
          onValueChange={onValueChange}
          aria-label={typeof title === "string" ? title : undefined}
          className="min-h-0 flex-1 gap-0 overflow-y-auto px-3 pb-2"
        >
          {sections.map((section, s) => (
            <div
              key={section.title ?? s}
              role="group"
              aria-label={section.title}
              className="py-1"
            >
              {section.title && (
                <div className="px-3 py-2 text-sm font-medium text-primary">
                  {section.title}
                </div>
              )}
              {section.rows.map((row) => (
                <label
                  key={row.id}
                  htmlFor={`${name}-${row.id}`}
                  className="flex cursor-pointer items-center gap-4 rounded-xl px-3 py-2.5 hover:bg-wa-highlight"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-base leading-6">{row.title}</span>
                    {row.description && (
                      <span className="text-sm text-muted-foreground">
                        {row.description}
                      </span>
                    )}
                  </span>
                  <RadioGroupItem id={`${name}-${row.id}`} value={row.id} />
                </label>
              ))}
            </div>
          ))}
        </RadioGroup>
        <div className="flex justify-end border-t p-4">
          <Button
            disabled={!value}
            onClick={() => {
              onSend(value)
              change(false)
            }}
          >
            {sendLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Horizontal cards of a carousel template.
 * Scrolls by one card with the side buttons, which hide at each end.
 */
function InteractiveMessageCarousel({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)

  const measure = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    const x = Math.abs(el.scrollLeft)
    // Attributes, not state: the arrows hide through CSS.
    el.parentElement!.toggleAttribute("data-scrolled", x >= 4)
    el.parentElement!.toggleAttribute(
      "data-at-end",
      x + el.clientWidth >= el.scrollWidth - 4
    )
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [measure])

  const step = (dir: 1 | -1) => {
    const el = ref.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
    el.scrollBy({
      left: dir * rtl * (card.offsetWidth + 8),
      behavior: smooth ? "smooth" : "auto",
    })
  }

  const arrow =
    "absolute top-1/2 z-10 -translate-y-1/2 bg-wa-elevated-emphasized text-foreground shadow-wa-floating rtl:[&_svg]:-scale-x-100"
  return (
    <div
      data-slot="interactive-message-carousel"
      role="group"
      aria-roledescription="carousel"
      className={cn("group/carousel relative w-full min-w-0", className)}
      {...props}
    >
      <div
        ref={ref}
        onScroll={measure}
        className="flex snap-x items-stretch gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Scroll to previous"
        onClick={() => step(-1)}
        className={cn(arrow, "start-3 group-not-data-scrolled/carousel:hidden")}
      >
        <IcChevronLeft />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Scroll to next"
        onClick={() => step(1)}
        className={cn(arrow, "end-3 group-data-at-end/carousel:hidden")}
      >
        <IcChevronRight />
      </Button>
    </div>
  )
}

/** One carousel card. Actions stick to the bottom so cards line up. */
function InteractiveMessageCarouselCard({
  className,
  direction = "incoming",
  ...props
}: React.ComponentProps<"div"> & { direction?: "incoming" | "outgoing" }) {
  return (
    <div
      data-slot="interactive-message-carousel-card"
      className={cn(
        "flex w-[min(336px,85%)] shrink-0 snap-start flex-col rounded-lg text-sm leading-[19px] shadow-wa-bubble [&>[data-slot=message-bubble-actions]]:mt-auto",
        direction === "incoming"
          ? "bg-wa-bubble-incoming"
          : "bg-wa-bubble-outgoing",
        className
      )}
      {...props}
    />
  )
}

/**
 * Tinted summary row on top of the body: booking confirmation, payment
 * reminder, sign-up confirmation and order status headers.
 */
function InteractiveSummary({
  className,
  icon,
  image,
  title,
  description,
  tone = "default",
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "onClick"> & {
  icon?: React.ReactNode
  image?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** `negative` for an overdue payment, `muted` for a past booking. */
  tone?: "default" | "negative" | "muted"
  onClick?: () => void
}) {
  const row = (
    <>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="size-12 shrink-0 rounded-lg object-cover"
        />
      ) : (
        icon && (
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-full bg-popover [&_svg]:size-6",
              tone === "negative" && "text-destructive",
              tone === "muted" && "text-wa-disabled"
            )}
          >
            {icon}
          </span>
        )
      )}
      <span className="flex min-w-0 flex-1 flex-col text-start">
        <span className="line-clamp-2 text-[15px] leading-5 font-semibold">
          {title}
        </span>
        {description && (
          <span className="truncate text-[13px] leading-[18px] text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </>
  )
  return (
    <div
      data-slot="interactive-summary"
      className={cn("p-[5px] pb-0", className)}
      {...props}
    >
      <div className="overflow-hidden rounded-lg bg-wa-bubble-overlay">
        {onClick ? (
          <button
            type="button"
            onClick={onClick}
            className="flex w-full cursor-pointer items-center gap-[9px] p-[9px] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            {row}
          </button>
        ) : (
          <div className="flex items-center gap-[9px] p-[9px]">{row}</div>
        )}
        {children && (
          <div className="mx-[9px] border-t border-dashed border-foreground/20 py-2">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}

export {
  useCopy,
  InteractiveMessage,
  InteractiveHeader,
  InteractiveBody,
  InteractiveSummary,
  MessageBubbleActions,
  MessageBubbleAction,
  MessageBubbleLinkAction,
  MessageBubbleCopyAction,
  ListMsgModal,
  InteractiveMessageCarousel,
  InteractiveMessageCarouselCard,
  type ListMsgSection,
  type MessageBubbleActionKind,
}
