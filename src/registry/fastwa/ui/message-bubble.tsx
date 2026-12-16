import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import {
  IcBookmarkFilled,
  IcDisappearingMessages,
  IcGradeFilled,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Emoji, EmojiText } from "@/registry/fastwa/ui/emoji"
import {
  MessageStatus,
  type MessageStatusValue,
  type SendFailReason,
} from "@/registry/fastwa/ui/message-status"

/**
 * Chat bubble. Incoming bubbles sit on the left on bubble-surface-incoming,
 * outgoing ones on the right on bubble-surface-outgoing. The first bubble of
 * a group gets a tail and loses the matching top corner radius.
 */
const bubbleVariants = cva(
  "group/bubble relative max-w-[var(--wa-bubble-max,95%)] rounded-[7.5px] text-[14.2px] leading-[19px] text-foreground shadow-wa-bubble",
  {
    variants: {
      direction: {
        incoming: "self-start bg-wa-bubble-incoming",
        outgoing: "self-end bg-wa-bubble-outgoing",
      },
      tail: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { direction: "incoming", tail: true, className: "rounded-tl-none" },
      { direction: "outgoing", tail: true, className: "rounded-tr-none" },
    ],
    defaultVariants: { direction: "incoming", tail: false },
  }
)

/**
 * Vertical stack of messages: 2px between messages of the
 * same sender, 12px between senders (a `tail` starts a new run). Side margins
 * and the bubble width limit (95%, 85%, 75% or 65%) follow the width of the
 * conversation, read from the `@container` that ConversationMsgs sets up. `group`
 * keeps room for sender photos in narrow ones.
 */
function MessageGroup({
  className,
  group = false,
  ...props
}: React.ComponentProps<"div"> & { group?: boolean }) {
  return (
    <div
      data-slot="message-group"
      className={cn(
        "flex flex-col gap-0.5 pe-[19px] pb-3 @min-[517px]:pe-[63px]",
        "@min-[450px]:[--wa-bubble-max:85%] @min-[551px]:[--wa-bubble-max:75%] @min-[780px]:[--wa-bubble-max:65%]",
        group ? "ps-[63px]" : "ps-[25px] @min-[517px]:ps-[63px]",
        className
      )}
      {...props}
    />
  )
}

function MessageBubble({
  className,
  direction,
  tail,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants>) {
  return (
    <div
      data-slot="message-bubble"
      data-direction={direction ?? "incoming"}
      className={cn(
        bubbleVariants({ direction, tail }),
        tail && "mt-2.5 first:mt-0",
        className
      )}
      // Keyboard hint for screen readers.
      aria-description="For more options, press left or right arrow key to access context menu"
      {...props}
    >
      {tail && <BubbleTail direction={direction ?? "incoming"} />}
      {direction === "outgoing" && <span className="sr-only">You:</span>}
      {children}
    </div>
  )
}

function BubbleTail({ direction }: { direction: "incoming" | "outgoing" }) {
  const incoming = direction === "incoming"
  return (
    <svg
      aria-hidden
      viewBox="0 0 8 13"
      width="8"
      height="13"
      className={cn(
        "absolute top-0",
        incoming
          ? "-left-2 text-wa-bubble-incoming"
          : "-right-2 -scale-x-100 text-wa-bubble-outgoing"
      )}
    >
      <path
        fill="rgba(11,20,26,0.13)"
        d="M1.5 1.5H8v11.2L1.6 4.2C.8 3.3.6 1.5 1.5 1.5Z"
        transform="translate(0 0.5)"
      />
      <path fill="currentColor" d="M1.5 0H8v11.2L1.6 2.7C.8 1.8.6 0 1.5 0Z" />
    </svg>
  )
}

/**
 * Sender photo for group chats: 28px, absolutely placed 38px to
 * the left of the first incoming bubble of a run. Rows of incoming group
 * messages need `pl-[38px]` so every bubble in the run stays aligned.
 */
function GroupChatProfilePicture({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="group-chat-profile-picture"
      className={cn(
        "absolute top-0 -left-[38px] z-[1] flex size-7 items-center justify-center overflow-hidden rounded-full [&>*]:!size-full [&>*]:!text-xs",
        className
      )}
      {...props}
    />
  )
}

/** Sender name shown on the first message of a group chat bubble. */
function MessageAuthor({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-author"
      className={cn(
        "truncate px-[9px] pt-1.5 text-[12.8px] leading-[22px] font-medium",
        className
      )}
      {...props}
    />
  )
}

/**
 * Message text. Meta (time + ticks) floats at the bottom right; an inline
 * spacer reserves room so the last line never runs under it.
 */
function MessageContent({
  className,
  children,
  time,
  status,
  failReason,
  edited,
  kept,
  starred,
  disappearing,
  automated,
  ...props
}: React.ComponentProps<"div"> & {
  time?: React.ReactNode
  status?: MessageStatusValue
  failReason?: SendFailReason
  edited?: boolean
  kept?: boolean
  starred?: boolean
  disappearing?: boolean
  automated?: boolean
}) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "relative ps-[9px] pe-[7px] pt-1.5 pb-2 break-words whitespace-pre-wrap",
        // The author line already brings the top padding.
        "[[data-slot=message-author]+&]:pt-0",
        className
      )}
      {...props}
    >
      {children}
      {time != null && (
        <>
          {/* Takes the same width as the meta, so the last line stops right before it. */}
          <span
            aria-hidden
            className="invisible inline-flex h-0 items-center px-1 align-middle text-[11px] whitespace-nowrap"
          >
            {automated && <span className="me-1">Automated greeting ·</span>}
            {[kept, starred, disappearing].map(
              (on, i) => on && <span key={i} className="w-[18px]" />
            )}
            {edited && <span className="ms-0.5 me-1 font-medium">Edited</span>}
            <span>{time}</span>
            {status && <span className="w-[19px]" />}
          </span>
          <MessageMeta
            className="absolute end-[7px] bottom-[3px]"
            time={time}
            status={status}
            failReason={failReason}
            edited={edited}
            kept={kept}
            starred={starred}
            disappearing={disappearing}
            automated={automated}
          />
        </>
      )}
    </div>
  )
}

/**
 * Time, marks and ticks: 11px text on a 15px line. `row` is
 * the 22px strip under documents, polls and cards, where it isn't laid over text.
 */
function MessageMeta({
  className,
  time,
  status,
  failReason,
  edited,
  kept,
  starred,
  disappearing,
  automated,
  overlay = false,
  row = false,
  ...props
}: React.ComponentProps<"div"> & {
  time: React.ReactNode
  status?: MessageStatusValue
  /** Error icon copy. */
  failReason?: SendFailReason
  edited?: boolean
  /** Kept in a disappearing-messages chat. */
  kept?: boolean
  /** Starred by you. */
  starred?: boolean
  /** Disappearing message. */
  disappearing?: boolean
  /** "Automated greeting". */
  automated?: boolean
  /** White meta on a dark gradient, for media bubbles. */
  overlay?: boolean
  /** Own line at the bottom of the bubble, 7px from its edge. */
  row?: boolean
}) {
  return (
    <div
      data-slot="message-meta"
      className={cn(
        "flex h-[15px] items-center text-[11px] leading-[15px] whitespace-nowrap text-wa-bubble-meta",
        row && "box-content justify-end ps-[7px] pe-[7px] pt-1 pb-[3px]",
        overlay && "text-white/90 [&_[data-slot=message-status]]:text-white/90",
        className
      )}
      {...props}
    >
      {automated && <span className="me-1">Automated greeting ·</span>}
      {kept && (
        <IcBookmarkFilled aria-label="Kept message" className="me-0.5 size-4" />
      )}
      {starred && (
        <IcGradeFilled
          role="img"
          aria-label="Starred"
          className="me-0.5 size-4"
        />
      )}
      {disappearing && (
        <IcDisappearingMessages
          aria-label="This is a disappearing message"
          className="me-0.5 size-4"
        />
      )}
      {edited && <span className="ms-0.5 me-1">Edited</span>}
      <span>{time}</span>
      {status && (
        <MessageStatus
          status={status}
          failReason={failReason}
          className="ms-[3px]"
        />
      )}
    </div>
  )
}

/** Quoted message preview inside a reply. */
function QuotedMsg({
  className,
  author,
  accentClassName = "bg-wa-avatar-purple-foreground",
  authorClassName = "text-wa-avatar-purple-foreground",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  author: React.ReactNode
  accentClassName?: string
  authorClassName?: string
}) {
  return (
    <div
      data-slot="quoted-msg"
      className={cn(
        "relative mx-[3px] mt-[3px] flex cursor-pointer overflow-hidden rounded-md bg-wa-bubble-overlay text-[13px] leading-[19px] dark:bg-black/20",
        className
      )}
      {...props}
    >
      <span className={cn("w-1 shrink-0", accentClassName)} />
      <div className="min-w-0 px-2.5 py-1.5">
        <div
          className={cn("truncate text-[12.8px] font-medium", authorClassName)}
        >
          {author}
        </div>
        <div className="line-clamp-3 text-wa-bubble-meta">{children}</div>
      </div>
    </div>
  )
}

/** Image/video bubble with rounded inset and meta over a gradient. */
function MessageMedia({
  className,
  time,
  status,
  caption,
  hd,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  time?: React.ReactNode
  status?: MessageStatusValue
  caption?: React.ReactNode
  /** Sent in HD quality: shows the HD mark at the bottom left. */
  hd?: boolean
}) {
  return (
    <div
      data-slot="message-media"
      className={cn("p-[3px]", className)}
      {...props}
    >
      <div className="relative overflow-hidden rounded-md [&_img]:block [&_img]:max-h-[338px] [&_img]:w-full [&_img]:object-cover">
        {children}
        {hd && (
          <span
            aria-label="HD"
            className="absolute bottom-1.5 left-1.5 z-10 flex h-5 items-center rounded-[4px] border-[1.5px] border-white px-[3px] text-[10px] leading-none font-bold text-white [filter:drop-shadow(0_0_1px_rgba(0,0,0,.4))]"
          >
            HD
          </span>
        )}
        {time != null && !caption && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-7 items-end justify-end bg-linear-to-b from-transparent to-black/50 pe-[5px] pb-[3px]">
            <MessageMeta overlay time={time} status={status} />
          </div>
        )}
      </div>
      {caption != null && (
        <MessageContent
          className="ps-1.5 pe-1 pt-[7px] pb-[5px] [&>[data-slot=message-meta]]:end-1 [&>[data-slot=message-meta]]:bottom-0"
          time={time}
          status={status}
        >
          {caption}
        </MessageContent>
      )}
    </div>
  )
}

/** Emoji reactions pill anchored under the bubble. */
function ReactionsBubble({
  className,
  children,
  count,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { count?: number; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="reactions-bubble"
      className={cn(
        "absolute -bottom-[22px] left-2 flex h-[26px] cursor-pointer items-center gap-0.5 rounded-full bg-wa-bubble-incoming px-1.5 text-sm shadow-[0_1px_3px_rgba(11,20,26,0.16)] ring-2 ring-wa-chat-wallpaper in-data-[direction=outgoing]:right-2 in-data-[direction=outgoing]:left-auto",
        className
      )}
      {...props}
    >
      {typeof children === "string" ? (
        <EmojiText size={16}>{children}</EmojiText>
      ) : (
        <Slot.Slottable>{children}</Slot.Slottable>
      )}
      {count != null && count > 1 && (
        <span className="ml-0.5 text-xs text-muted-foreground">{count}</span>
      )}
    </Comp>
  )
}

/** Splits a string into emoji graphemes, or returns null if it holds anything else. */
function emojiOnly(text: string): string[] | null {
  const t = text.trim()
  if (!t) return null
  const parts = [
    ...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(t),
  ]
    .map((s) => s.segment)
    .filter((s) => s.trim())
  return parts.every((p) =>
    /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(p)
  )
    ? parts
    : null
}

/**
 * Message made only of 1-3 emoji, shown large without a bubble.
 * A single animated emoji is 60px; otherwise the sizes are
 * 48 / 36 / 24px for 1 / 2 / 3.
 */
function EmojiMessage({
  className,
  emoji,
  meta,
  ...props
}: React.ComponentProps<"div"> & { emoji: string[]; meta?: React.ReactNode }) {
  const size = emoji.length === 1 ? 60 : emoji.length === 2 ? 36 : 24
  return (
    <div
      data-slot="emoji-message"
      className={cn("relative flex flex-col items-end", className)}
      {...props}
    >
      <div className="flex justify-center ps-[9px] pe-1 pt-1.5">
        {emoji.map((e, i) => (
          <Emoji key={i} emoji={e} size={size} className="mx-0.5" />
        ))}
      </div>
      {meta && (
        <div className="rounded-[7.5px] bg-wa-bubble-incoming py-[3px] ps-1.5 pe-[7px] shadow-[0_1px_1px_rgba(11,20,26,0.13)] in-data-[direction=outgoing]:bg-wa-bubble-outgoing">
          {meta}
        </div>
      )}
    </div>
  )
}

/**
 * Hidden spoiler text: transparent text over a speckled
 * mask until clicked; the mask fades out over 0.45s after a 0.15s delay.
 */
function Spoiler({
  className,
  open: shown,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <span
      data-slot="spoiler"
      role={shown ? undefined : "button"}
      tabIndex={shown ? undefined : 0}
      aria-label={shown ? undefined : "Hidden spoiler. Click to reveal."}
      onClick={() => onOpenChange(true)}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onOpenChange(true)
      }
      className={cn(
        "relative rounded-[4px] px-0.5",
        !shown && "cursor-pointer text-transparent select-none",
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[4px] bg-[radial-gradient(currentColor_0.6px,transparent_0.8px)] bg-[length:4px_4px] text-foreground/50 transition-opacity delay-150 duration-450 ease-out",
          shown && "opacity-0"
        )}
      />
    </span>
  )
}

/**
 * Long text clamp: the body is cut after `lines`
 * lines with a "Read more" link that expands it in place.
 */
function TextLineClamp({
  className,
  open,
  onOpenChange,
  children,
  lines = 12,
  ...props
}: React.ComponentProps<"div"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  lines?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const el = ref.current
    // Only whether the button shows, so an attribute and CSS are enough.
    if (el && !open)
      el.parentElement!.toggleAttribute(
        "data-clamped",
        el.scrollHeight > el.clientHeight + 1
      )
  }, [children, lines, open])
  return (
    <div
      data-slot="text-line-clamp"
      className={cn("group/read-more", className)}
      {...props}
    >
      <div
        ref={ref}
        className="relative overflow-hidden"
        style={
          open
            ? undefined
            : {
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: lines,
              }
        }
      >
        {children}
      </div>
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className="hidden cursor-pointer group-data-clamped/read-more:inline text-sm font-medium text-wa-link hover:underline"
        >
          Read more
        </button>
      )}
    </div>
  )
}

export {
  TextLineClamp,
  Spoiler,
  EmojiMessage,
  emojiOnly,
  MessageGroup,
  MessageBubble,
  MessageAuthor,
  GroupChatProfilePicture,
  MessageContent,
  MessageMeta,
  QuotedMsg,
  MessageMedia,
  ReactionsBubble,
  bubbleVariants,
}
