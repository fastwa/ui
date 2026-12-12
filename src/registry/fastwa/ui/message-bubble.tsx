import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Ban, Bookmark, Timer } from "lucide-react"

import { cn } from "@/lib/utils"
import { Emoji, EmojiText } from "@/registry/fastwa/ui/emoji"
import { MessageStatus, type MessageStatusValue, type SendFailReason } from "@/registry/fastwa/ui/message-status"

/**
 * Chat bubble. Incoming bubbles sit on the left on bubble-surface-incoming,
 * outgoing ones on the right on bubble-surface-outgoing. The first bubble of
 * a group gets a tail and loses the matching top corner radius.
 */
const bubbleVariants = cva(
  "group/bubble relative max-w-[min(65%,560px)] rounded-lg text-sm leading-[19px] text-foreground shadow-wa-bubble",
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

/** Vertical stack for consecutive messages. */
function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex flex-col gap-0.5 px-[63px] pb-2", className)}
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
      className={cn(bubbleVariants({ direction, tail }), tail && "mt-1.5", className)}
      // WAWebTextBubbleRow keyboard hint for screen readers.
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
      <path
        fill="currentColor"
        d="M1.5 0H8v11.2L1.6 2.7C.8 1.8.6 0 1.5 0Z"
      />
    </svg>
  )
}

/**
 * Sender photo for group chats (WAWebGroupChatProfilePicture with the
 * DetailImage `groupProfilePicture` theme): 28px, absolutely placed 38px to
 * the left of the first incoming bubble of a run. Rows of incoming group
 * messages need `pl-[38px]` so every bubble in the run stays aligned.
 */
function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "absolute top-0 -left-[38px] z-[1] flex size-7 items-center justify-center overflow-hidden rounded-full [&>*]:!size-full [&>*]:!text-xs",
        className
      )}
      {...props}
    />
  )
}

/** Sender name shown on the first message of a group chat bubble. */
function MessageAuthor({
  className,
  ...props
}: React.ComponentProps<"div">) {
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
  disappearing,
  automated,
  ...props
}: React.ComponentProps<"div"> & {
  time?: React.ReactNode
  status?: MessageStatusValue
  failReason?: SendFailReason
  edited?: boolean
  kept?: boolean
  disappearing?: boolean
  automated?: boolean
}) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "relative px-[9px] pt-1.5 pb-2 break-words whitespace-pre-wrap",
        className
      )}
      {...props}
    >
      {children}
      {time != null && (
        <>
          <span
            aria-hidden
            className={cn(
              "inline-block h-px align-middle",
              status ? "w-[84px]" : "w-[60px]",
              edited && "w-[124px]",
              (kept || disappearing) && "w-[100px]",
              automated && "w-[200px]"
            )}
          />
          <MessageMeta
            className="absolute right-[7px] bottom-[3px]"
            time={time}
            status={status}
            failReason={failReason}
            edited={edited}
            kept={kept}
            disappearing={disappearing}
            automated={automated}
          />
        </>
      )}
    </div>
  )
}

function MessageMeta({
  className,
  time,
  status,
  failReason,
  edited,
  kept,
  disappearing,
  automated,
  overlay = false,
  ...props
}: React.ComponentProps<"div"> & {
  time: React.ReactNode
  status?: MessageStatusValue
  /** Error icon copy (WAWebMsgSendFailIcon). */
  failReason?: SendFailReason
  edited?: boolean
  /** Kept in a disappearing-messages chat (WAWebMessageMeta, WAWebTextBubbleMeta). */
  kept?: boolean
  /** Disappearing message (WAWebTextBubbleRow). */
  disappearing?: boolean
  /** "Automated greeting" (WAWebMessageMeta). */
  automated?: boolean
  /** White meta on a dark gradient, for media bubbles. */
  overlay?: boolean
}) {
  return (
    <div
      data-slot="message-meta"
      className={cn(
        "flex h-[15px] items-center gap-[3px] text-[11px] leading-[15px] whitespace-nowrap text-wa-bubble-meta",
        overlay && "text-white/90 [&_[data-slot=message-status]]:text-white/90",
        className
      )}
      {...props}
    >
      {automated && <span>Automated greeting ·</span>}
      {kept && <Bookmark aria-label="Kept message" className="size-3 fill-current" />}
      {disappearing && <Timer aria-label="This is a disappearing message" className="size-3" />}
      {edited && <span>Edited</span>}
      <span>{time}</span>
      {status && <MessageStatus status={status} failReason={failReason} />}
    </div>
  )
}

/** Quoted message preview inside a reply. */
function MessageQuote({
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
      data-slot="message-quote"
      className={cn(
        "relative mx-[3px] mt-[3px] flex cursor-pointer overflow-hidden rounded-md bg-wa-bubble-overlay text-[13px] leading-[19px] dark:bg-black/20",
        className
      )}
      {...props}
    >
      <span className={cn("w-1 shrink-0", accentClassName)} />
      <div className="min-w-0 px-2.5 py-1.5">
        <div className={cn("truncate text-[12.8px] font-medium", authorClassName)}>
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
  /** Sent in HD quality: shows the HD mark (WAWebHdMark) at the bottom left. */
  hd?: boolean
}) {
  return (
    <div data-slot="message-media" className={cn("p-[3px]", className)} {...props}>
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
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-7 items-end justify-end bg-linear-to-b from-transparent to-black/50 px-1.5 pb-1">
            <MessageMeta overlay time={time} status={status} />
          </div>
        )}
      </div>
      {caption != null && (
        <MessageContent className="px-1.5 pt-1.5 pb-1" time={time} status={status}>
          {caption}
        </MessageContent>
      )}
    </div>
  )
}

/** Emoji reactions pill anchored under the bubble. */
function MessageReactions({
  className,
  children,
  count,
  ...props
}: React.ComponentProps<"button"> & { count?: number }) {
  return (
    <button
      type="button"
      data-slot="message-reactions"
      className={cn(
        "absolute -bottom-[22px] left-2 flex h-[26px] cursor-pointer items-center gap-0.5 rounded-full bg-wa-bubble-incoming px-1.5 text-sm shadow-[0_1px_3px_rgba(11,20,26,0.16)] ring-2 ring-wa-chat-wallpaper in-data-[direction=outgoing]:right-2 in-data-[direction=outgoing]:left-auto",
        className
      )}
      {...props}
    >
      {typeof children === "string" ? <EmojiText size={16}>{children}</EmojiText> : children}
      {count != null && count > 1 && (
        <span className="ml-0.5 text-xs text-muted-foreground">{count}</span>
      )}
    </button>
  )
}

/** Splits a string into emoji graphemes, or returns null if it holds anything else. */
function emojiOnly(text: string): string[] | null {
  const t = text.trim()
  if (!t) return null
  const parts = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(t)].map((s) => s.segment).filter((s) => s.trim())
  return parts.every((p) => /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(p)) ? parts : null
}

/**
 * Message made only of 1-3 emoji, shown large without a bubble.
 * WAWebMessageStaticSingleEmoji uses 60px for one emoji; WAWebMessageMultiEmoji
 * picks WAWebMessageLargeEmoji sizes 48 / 36 / 24px for 1 / 2 / 3.
 */
function EmojiMessage({
  className,
  emoji,
  meta,
  ...props
}: React.ComponentProps<"div"> & { emoji: string[]; meta?: React.ReactNode }) {
  const size = emoji.length === 1 ? 60 : emoji.length === 2 ? 36 : 24
  return (
    <div data-slot="emoji-message" className={cn("relative flex flex-col items-end", className)} {...props}>
      <div className="flex justify-center pt-1.5 pr-[17px] pb-3.5 pl-[15px]">
        {emoji.map((e, i) => (
          <Emoji key={i} emoji={e} size={size} className="mx-0.5" />
        ))}
      </div>
      {meta && <div className="-mt-3 rounded-full bg-wa-bubble-incoming/90 px-1.5 shadow-wa-bubble">{meta}</div>}
    </div>
  )
}

/**
 * Hidden spoiler text (WAWebSpoiler): transparent text over a speckled
 * mask until clicked; the mask fades out over 0.45s after a 0.15s delay.
 */
function Spoiler({ className, children, ...props }: React.ComponentProps<"span">) {
  const [shown, setShown] = React.useState(false)
  return (
    <span
      data-slot="spoiler"
      role={shown ? undefined : "button"}
      tabIndex={shown ? undefined : 0}
      aria-label={shown ? undefined : "Hidden spoiler. Click to reveal."}
      onClick={() => setShown(true)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setShown(true)}
      className={cn("relative rounded-[4px] px-0.5", !shown && "cursor-pointer text-transparent select-none", className)}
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
 * Long text clamp (WAWebTextLineClamp): the body is cut after `lines`
 * lines with a "Read more" link that expands it in place.
 */
function ReadMore({ className, children, lines = 12, ...props }: React.ComponentProps<"div"> & { lines?: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(false)
  const [clamped, setClamped] = React.useState(false)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (el) setClamped(el.scrollHeight > el.clientHeight + 1)
  }, [children, lines])
  return (
    <div data-slot="read-more" className={className} {...props}>
      <div ref={ref} className="relative overflow-hidden" style={open ? undefined : { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines }}>
        {children}
      </div>
      {clamped && !open && (
        <button type="button" onClick={() => setOpen(true)} className="cursor-pointer text-sm font-medium text-wa-link hover:underline">
          Read more
        </button>
      )}
    </div>
  )
}

/**
 * Placeholder left after "Delete for everyone" (WAWebMessageRevoked):
 * ban icon, italic copy, time only (no ticks).
 */
function RevokedMessage({ mine = false, time }: { mine?: boolean; time?: React.ReactNode }) {
  return (
    <MessageContent time={time}>
      <span data-slot="revoked-message" className="inline-flex items-center gap-1.5 text-wa-bubble-meta italic">
        <Ban className="size-4 shrink-0 not-italic" />
        {mine ? "You deleted this message" : "This message was deleted"}
      </span>
    </MessageContent>
  )
}

export {
  RevokedMessage,
  ReadMore,
  Spoiler,
  EmojiMessage,
  emojiOnly,
  MessageGroup,
  MessageBubble,
  MessageAuthor,
  MessageAvatar,
  MessageContent,
  MessageMeta,
  MessageQuote,
  MessageMedia,
  MessageReactions,
  bubbleVariants,
}
