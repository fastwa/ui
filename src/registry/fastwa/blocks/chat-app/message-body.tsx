"use client"

import * as React from "react"
import { IcCalendarMonth } from "@/registry/fastwa/icons/ic-calendar-month"
import { IcPlayArrowFilled } from "@/registry/fastwa/icons/ic-play-arrow-filled"
import { IcPrivacyTip } from "@/registry/fastwa/icons/ic-privacy-tip"
import { OrderDetails } from "@/registry/fastwa/ui/commerce"
import { FlowResponseMessage } from "@/registry/fastwa/ui/flow"
import {
  InteractiveBody,
  InteractiveHeader,
  ListMsgModal,
  MessageBubbleAction,
  MessageBubbleActions,
  MessageBubbleCopyAction,
  useCopy,
  MessageBubbleLinkAction,
} from "@/registry/fastwa/ui/interactive-message"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import { MessageNotificationCallLog } from "@/registry/fastwa/ui/call"
import {
  ContactMessage,
  ContactMessageAction,
  DeletedMessage,
  DocumentMessage,
  GroupInviteMessage,
  MediaLinkPreview,
  MessageLink,
  PollMessage,
} from "@/registry/fastwa/ui/message-attachments"
import {
  MessageContent,
  MessageMedia,
  MessageMeta,
  TextLineClamp,
  Spoiler,
} from "@/registry/fastwa/ui/message-bubble"
import { MessageStatus } from "@/registry/fastwa/ui/message-status"
import { toast } from "@/registry/fastwa/ui/toast"
import {
  useVoicePlayer,
  VoiceMessage,
} from "@/registry/fastwa/ui/voice-message"
import { EmojiText } from "@/registry/fastwa/ui/emoji"
import {
  AlbumMessage,
  EventMessage,
  ViewOnceMessage,
} from "@/registry/fastwa/ui/message-media"
import { initials, type Message, type NewMessage } from "./data"

/* One component per message part that needs its own state. */

function LongText({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <TextLineClamp lines={6} open={open} onOpenChange={setOpen}>
      {children}
    </TextLineClamp>
  )
}

function SpoilerText({ children }: { children: string }) {
  const [open, setOpen] = React.useState(false)
  return (
    <Spoiler open={open} onOpenChange={setOpen}>
      <EmojiText>{children}</EmojiText>
    </Spoiler>
  )
}

function VoiceNote({
  duration,
  ...props
}: Omit<React.ComponentProps<typeof VoiceMessage>, "state"> & {
  duration: number
}) {
  return <VoiceMessage state={useVoicePlayer({ duration })} {...props} />
}

function CopyCode({
  code,
  ...props
}: Omit<
  React.ComponentProps<typeof MessageBubbleCopyAction>,
  "copied" | "onClick"
> & { code: string }) {
  const { copied, copy } = useCopy()
  return (
    <MessageBubbleCopyAction
      copied={copied}
      onClick={() => copy(code)}
      {...props}
    />
  )
}

export function MessageBody({
  message: m,
  onVote,
  onQuarantined,
  rsvp = {},
  onRsvp,
  onVcard,
  onDocIssue,
  onLink,
  onVideo,
  onEventLink,
  onAnswer,
  onOpen,
  answered = false,
}: {
  message: Message
  /** Sends a quick reply, a list choice or a flow response that quotes this message. */
  onAnswer: (m: NewMessage) => void
  /** Opens a flow, or the answers sent to one, in the side panel. */
  onOpen: (panel: { flow: string } | { response: string }) => void
  /** This flow already has a response. */
  answered?: boolean
  onVote: (id: string) => void
  onQuarantined?: () => void
  rsvp?: Record<string, "going" | "maybe" | "not-going">
  onRsvp?: (id: string, r: "going" | "maybe" | "not-going") => void
  onVcard?: (name: string, choose: boolean) => void
  onDocIssue?: (
    issue: "missing" | "harmful" | "unsupported" | "changed" | "pdf",
    name: string
  ) => void
  onLink?: (href: string) => void
  onEventLink?: () => void
  onVideo?: (m: { title: string; url: string }) => void
}) {
  switch (m.kind) {
    case "text":
      if (m.revoked)
        return (
          <MessageContent time={m.time}>
            <DeletedMessage mine={m.from === "me"} />
          </MessageContent>
        )
      return (
        <MessageContent
          time={m.time}
          status={m.status}
          failReason={m.failReason}
          starred={m.starred}
          edited={m.edited}
          kept={m.kept}
          disappearing={m.disappearing}
        >
          <LongText>
            {m.text
              .split(/\|\|(.+?)\|\|/)
              .map((part, i) =>
                i % 2 ? (
                  <SpoilerText key={i}>{part}</SpoilerText>
                ) : (
                  <EmojiText key={i}>{part}</EmojiText>
                )
              )}
          </LongText>
        </MessageContent>
      )
    case "link":
      return (
        <>
          <MediaLinkPreview
            url={m.url}
            title={m.title}
            description={m.description}
          />
          {m.event && (
            /* Event link */
            <div className="px-[7px] pt-1">
              <Button variant="tonal" size="sm" onClick={onEventLink}>
                <IcCalendarMonth /> View event
              </Button>
            </div>
          )}
          {m.video && (
            <div className="flex gap-2 px-[7px] pt-1">
              <Button variant="tonal" size="sm" onClick={() => onVideo?.(m)}>
                <IcPlayArrowFilled /> Open video player
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onLink?.(m.url)}>
                Open link
              </Button>
            </div>
          )}
          <MessageContent time={m.time} status={m.status}>
            <MessageLink href={m.url} onOpenRequest={onLink}>
              {m.text}
            </MessageLink>
          </MessageContent>
        </>
      )
    case "voice":
      return (
        <VoiceNote
          duration={m.duration}
          variant={m.audio ? "audio" : "voice"}
          mediaState={m.mediaState}
          onMediaAction={() => toast("Downloading voice message")}
          avatar={
            <Avatar size="md">
              <AvatarFallback color={getAvatarColor(m.from)}>
                {initials(m.from === "me" ? "Me" : m.from)}
              </AvatarFallback>
            </Avatar>
          }
          time={m.time}
          meta={m.status && <MessageStatus status={m.status} />}
        />
      )
    case "document":
      return (
        <>
          {m.quarantined ? (
            /* Opens the quarantined attachment warning */
            <button
              type="button"
              onClick={() => onQuarantined?.()}
              className="m-[3px] flex w-[280px] cursor-pointer items-center gap-3 rounded-md bg-wa-bubble-overlay p-3 text-left"
            >
              <IcPrivacyTip className="size-8 shrink-0 text-wa-negative-emphasized" />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm">{m.name}</span>
                <span className="text-xs text-muted-foreground">
                  Attachment blocked
                </span>
              </span>
            </button>
          ) : (
            <DocumentMessage
              name={m.name}
              size={m.size}
              pages={m.pages}
              onDownload={() =>
                m.issue
                  ? onDocIssue?.(m.issue, m.name)
                  : toast(`Downloading ${m.name}`)
              }
            />
          )}
          <MessageMeta
            row
            time={m.time}
            status={m.status}
            failReason={m.failReason}
          />
        </>
      )
    case "poll":
      return (
        <>
          <PollMessage
            question={m.question}
            options={m.options}
            selected={m.selected}
            onVote={onVote}
          />
          <MessageMeta row time={m.time} status={m.status} />
        </>
      )
    case "call":
      return m.joined != null ? (
        /* Group call summary */
        <MessageNotificationCallLog
          direction={m.direction}
          type={m.video ? "video" : "voice"}
          title={m.video ? "Video call" : "Voice call"}
          time={m.time}
          joined={m.joined}
        />
      ) : (
        /* Call {name} for answered calls, Call back when missed */
        <MessageNotificationCallLog
          direction={m.direction}
          type={m.video ? "video" : "voice"}
          time={m.time}
          group={m.group}
          unanswered={m.unanswered}
          onCallBack={() => toast("Calling…")}
          actionLabel={
            m.direction === "missed" || m.from === "me"
              ? "Call back"
              : `Call ${m.from}`
          }
        />
      )
    case "album":
      return (
        <AlbumMessage
          images={m.images}
          onOpen={(i) => toast(`Open photo ${i + 1}`)}
          footer={
            <MessageMeta
              row
              className="px-[3px] pt-[3px] pb-0"
              time={m.time}
              status={m.status}
            />
          }
        />
      )
    case "event":
      return (
        <>
          <EventMessage
            title={m.title}
            date={m.date}
            location={m.location}
            call={m.call}
            canceled={m.canceled}
            going={3}
            response={rsvp[m.id]}
            onResponse={m.from === "me" ? undefined : (r) => onRsvp?.(m.id, r)}
            onEdit={m.from === "me" ? () => toast("Edit event") : undefined}
          />
          <MessageMeta row time={m.time} />
        </>
      )
    case "invite":
      return (
        <>
          <GroupInviteMessage
            name={m.group}
            expired={m.expired}
            onView={() => toast(`Opening invite to ${m.group}`)}
          />
          <MessageMeta row time={m.time} />
        </>
      )
    case "contact":
      return (
        <>
          <ContactMessage
            name={m.name}
            actions={
              <>
                <ContactMessageAction onClick={() => onVcard?.(m.name, false)}>
                  View
                </ContactMessageAction>
                <ContactMessageAction onClick={() => onVcard?.(m.name, true)}>
                  Message
                </ContactMessageAction>
                <ContactMessageAction
                  onClick={() => toast("Download contact?")}
                >
                  Save contact
                </ContactMessageAction>
                <ContactMessageAction
                  onClick={() =>
                    toast(
                      "You're no longer a group admin. Only group admins can add members to the group."
                    )
                  }
                >
                  Add to group
                </ContactMessageAction>
              </>
            }
          />
          <MessageMeta row time={m.time} />
        </>
      )
    case "viewOnce":
      return (
        <ViewOnceMessage
          kind={m.media}
          received={m.from !== "me"}
          opened={m.opened}
          expired={m.expired}
          time={m.time}
          status={m.status}
          onLearnMore={() => toast("Learn more")}
        />
      )
    case "liveLocation":
      return (
        <MessageContent time={m.time}>
          <span className="block font-medium">Live location not available</span>
          <span className="text-sm text-wa-bubble-meta">
            Live location is not available on this device. View location on your
            phone.
          </span>
        </MessageContent>
      )
    case "unsupported":
      /* Unknown message type */
      return (
        <MessageContent time={m.time}>
          <span className="text-sm text-wa-bubble-meta italic">
            This message type isn&apos;t supported. To see it, get the latest
            version of WhatsApp.
          </span>
        </MessageContent>
      )
    case "image":
      return (
        <MessageMedia
          time={m.time}
          status={m.status}
          caption={m.caption}
          hd={m.hd}
          aria-label="Open picture"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt="" />
          {m.gif && <GifPlayOverlay />}
        </MessageMedia>
      )
    case "interactive":
      return <InteractiveMessageBody message={m} onAnswer={onAnswer} />
    case "order":
      return (
        <div className="w-[336px] max-w-full">
          <OrderDetails
            orderId={m.orderId}
            name={m.item}
            payWith="Pix"
            total={m.total}
          />
          <InteractiveBody time={m.time}>{m.text}</InteractiveBody>
          <MessageBubbleActions>
            <MessageBubbleAction onClick={() => toast("Opening order details")}>
              Review and pay
            </MessageBubbleAction>
            <CopyCode code={m.code} copiedLabel="Pix code copied">
              Copy Pix code
            </CopyCode>
          </MessageBubbleActions>
        </div>
      )
    case "flow":
      return (
        <div className="w-[336px] max-w-full">
          <InteractiveBody time={m.time}>{m.text}</InteractiveBody>
          <MessageBubbleActions>
            <MessageBubbleAction
              kind="flow"
              disabled={answered}
              onClick={() => onOpen({ flow: m.id })}
            >
              {m.cta}
            </MessageBubbleAction>
          </MessageBubbleActions>
        </div>
      )
    case "flowResponse":
      return (
        <div className="w-[336px] max-w-full">
          <FlowResponseMessage
            title={m.title}
            time={m.time}
            status={m.status}
            onClick={() => onOpen({ response: m.id })}
          />
        </div>
      )
    default:
      return null
  }
}

/** Quick replies lock after one is sent; the list opens a dialog. */
export function InteractiveMessageBody({
  message: m,
  onAnswer,
}: {
  message: Extract<Message, { kind: "interactive" }>
  onAnswer: (m: NewMessage) => void
}) {
  const [sent, setSent] = React.useState<string | null>(null)
  const [listOpen, setListOpen] = React.useState(false)
  const [row, setRow] = React.useState("")
  const answer = (text: string) => onAnswer({ kind: "text", text })
  return (
    <div className="w-[336px] max-w-full">
      {m.title && <InteractiveHeader title={m.title} />}
      <InteractiveBody footer={m.footer} time={m.time}>
        {m.text}
      </InteractiveBody>
      <MessageBubbleActions>
        {m.replies?.map((r) => (
          <MessageBubbleAction
            key={r}
            kind="reply"
            disabled={sent === r}
            onClick={() => {
              setSent(r)
              answer(r)
            }}
          >
            {r}
          </MessageBubbleAction>
        ))}
        {m.code && <CopyCode code={m.code}>Copy code</CopyCode>}
        {m.url && (
          <MessageBubbleLinkAction href={m.url.href}>
            {m.url.label}
          </MessageBubbleLinkAction>
        )}
        {m.list && (
          <MessageBubbleAction kind="list" onClick={() => setListOpen(true)}>
            {m.list.label}
          </MessageBubbleAction>
        )}
      </MessageBubbleActions>
      {m.list && (
        <ListMsgModal
          open={listOpen}
          onOpenChange={setListOpen}
          title={m.list.label}
          sections={m.list.sections}
          value={row}
          onValueChange={setRow}
          onSend={(id) => {
            const row = m
              .list!.sections.flatMap((s) => s.rows)
              .find((x) => x.id === id)
            if (row) answer(row.title)
          }}
        />
      )}
    </div>
  )
}

/** GIF badge + play affordance over the first frame. */
export function GifPlayOverlay() {
  const [playing, setPlaying] = React.useState(false)
  return (
    !playing && (
      <button
        type="button"
        aria-label="Play GIF"
        onClick={() => setPlaying(true)}
        className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-black/50 text-xs font-bold text-white">
          GIF
        </span>
      </button>
    )
  )
}
