"use client"

import * as React from "react"
import { Ban, Download, FileText, MapPin, UserRound, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

/* ------------------------------- Document -------------------------------- */

const docColors: Record<string, string> = {
  pdf: "bg-[#e5252a]",
  doc: "bg-[#2b579a]",
  docx: "bg-[#2b579a]",
  xls: "bg-[#217346]",
  xlsx: "bg-[#217346]",
  csv: "bg-[#217346]",
  ppt: "bg-[#d24726]",
  pptx: "bg-[#d24726]",
  zip: "bg-[#757778]",
}

/** Document attachment card (icon by extension, name, pages / size). */
function DocumentMessage({
  className,
  name,
  extension,
  size,
  pages,
  thumbnail,
  onDownload,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  extension?: string
  size?: string
  pages?: number
  thumbnail?: string
  onDownload?: () => void
}) {
  const ext = (extension ?? name.split(".").pop() ?? "").toLowerCase()
  return (
    <div data-slot="document-message" className={cn("w-[min(336px,100%)] p-[3px]", className)} {...props}>
      {thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={thumbnail} alt="" className="mb-[3px] h-[100px] w-full rounded-t-md object-cover object-top" />
      )}
      <div className="flex items-center gap-3 rounded-md bg-wa-bubble-overlay px-3 py-3 dark:bg-black/20">
        <span
          className={cn(
            "flex h-10 w-[30px] shrink-0 items-end justify-center rounded-[3px] pb-1 text-[8px] font-bold text-white uppercase",
            docColors[ext] ?? "bg-wa-avatar-gray-foreground"
          )}
        >
          {ext.slice(0, 4) || <FileText className="size-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm">{name}</div>
          <div className="text-xs text-wa-bubble-meta">
            {[pages != null && `${pages} page${pages === 1 ? "" : "s"}`, ext.toUpperCase(), size]
              .filter(Boolean)
              .join(" • ")}
          </div>
        </div>
        {onDownload && (
          <button
            type="button"
            aria-label="Download"
            onClick={onDownload}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-bubble-meta ring-1 ring-current/40 hover:bg-wa-highlight"
          >
            <Download className="size-5" />
          </button>
        )}
      </div>
    </div>
  )
}

/* ------------------------------ Link preview ----------------------------- */

function LinkPreview({
  className,
  url,
  title,
  description,
  image,
  layout = "compact",
  ...props
}: React.ComponentProps<"a"> & {
  url: string
  title: string
  description?: string
  image?: string
  /** "large" puts the image on top (videos, articles with og:image). */
  layout?: "compact" | "large"
}) {
  let host = url
  try {
    host = new URL(url).hostname.replace(/^www\./, "")
  } catch {}
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      data-slot="link-preview"
      className={cn(
        "m-[3px] flex overflow-hidden rounded-md bg-wa-bubble-overlay text-left no-underline dark:bg-black/20",
        layout === "large" ? "flex-col" : "flex-row",
        className
      )}
      {...props}
    >
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className={cn(
            "shrink-0 object-cover",
            layout === "large" ? "max-h-[180px] w-full" : "size-[88px]"
          )}
        />
      )}
      <div className="min-w-0 flex-1 px-2.5 py-2">
        <div className="line-clamp-2 text-sm leading-[19px] font-medium text-foreground">{title}</div>
        {description && (
          <div className="mt-0.5 line-clamp-2 text-xs leading-4 text-wa-bubble-meta">{description}</div>
        )}
        <div className="mt-1 truncate text-xs text-wa-bubble-meta">{host}</div>
      </div>
    </a>
  )
}

/** Inline link inside message text. */
function MessageLink({
  className,
  onOpenRequest,
  onClick,
  ...props
}: React.ComponentProps<"a"> & {
  /** Intercept the click to confirm first (see LinkSafetyDialog). */
  onOpenRequest?: (href: string) => void
}) {
  return (
    <a
      target="_blank"
      rel="noreferrer noopener"
      className={cn("break-all text-wa-link underline-offset-2 hover:underline", className)}
      onClick={(e) => {
        onClick?.(e)
        if (onOpenRequest && props.href) {
          e.preventDefault()
          onOpenRequest(props.href)
        }
      }}
      {...props}
    />
  )
}

/** Hosts with non-ASCII or punycode labels may imitate another site. */
function isSuspiciousUrl(href: string) {
  try {
    const host = new URL(href).hostname
    return host.split(".").some((l) => l.startsWith("xn--")) || /[^\x00-\x7f]/.test(href.split("/")[2] ?? "")
  } catch {
    return false
  }
}

/**
 * Confirmation before leaving WhatsApp: WAWebExternalLinkPopup ("Open this
 * link?"), WAWebSuspiciousLinkPopup and WAWebLongLinkPop for long URLs.
 */
function LinkSafetyContent({ href, onOpen, onCancel }: { href: string; onOpen: () => void; onCancel: () => void }) {
  const suspicious = isSuspiciousUrl(href)
  const long = href.length > 80
  return (
    <div data-slot="link-safety" className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-medium">{suspicious ? "Suspicious link" : long ? "Open link" : "Open this link?"}</h2>
        {suspicious && (
          <p className="flex gap-2 text-sm text-muted-foreground">
            <TriangleAlert className="size-5 shrink-0 text-wa-warning" />
            This link contains unusual characters. It may be trying to appear as another site.
          </p>
        )}
        <p className="rounded-lg bg-wa-wash p-3 text-sm break-all">{href}</p>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="h-10 cursor-pointer rounded-full px-5 text-sm font-medium text-wa-action-emphasized hover:bg-wa-highlight">
          No, cancel
        </button>
        <button type="button" onClick={onOpen} className="h-10 cursor-pointer rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
          {suspicious ? "Open link" : long ? "Open in browser" : "Yes, open"}
        </button>
      </div>
    </div>
  )
}

/** WAWebCopyLinkToast copy. */
const COPY_LINK_TOAST = { ok: "Link copied to clipboard.", error: "Couldn't copy to clipboard. Copy using mouse or keyboard." } as const

/* ------------------------------ Contact card ----------------------------- */

function ContactMessage({
  className,
  name,
  avatar,
  actions,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  avatar?: React.ReactNode
  /** Footer buttons ("Message", "Add to a group"...). */
  actions?: React.ReactNode
}) {
  return (
    <div data-slot="contact-message" className={cn("w-[min(300px,100%)]", className)} {...props}>
      <div className="flex items-center gap-3 px-3 pt-3 pb-2">
        {avatar ?? (
          <span className="flex size-12 items-center justify-center rounded-full bg-wa-avatar-gray text-wa-avatar-gray-foreground">
            <UserRound className="size-6" />
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-base font-medium">{name}</span>
      </div>
      {actions && (
        <div className="mt-1 flex border-t border-black/10 dark:border-white/10 [&>*]:flex-1 [&>*+*]:border-l [&>*+*]:border-black/10 dark:[&>*+*]:border-white/10">
          {actions}
        </div>
      )}
    </div>
  )
}

/**
 * Group invite message (WAWebGroupsV4InviteMsg): group photo, name,
 * "WhatsApp group invite" and View invite, or "Invite expired".
 */
function GroupInviteMessage({
  className,
  name,
  avatar,
  expired = false,
  onView,
  ...props
}: React.ComponentProps<"div"> & { name: string; avatar?: React.ReactNode; expired?: boolean; onView?: () => void }) {
  return (
    <div data-slot="group-invite-message" className={cn("w-[min(300px,100%)]", className)} {...props}>
      <div className="flex items-center gap-3 px-3 pt-3 pb-2">
        {avatar ?? (
          <span className="flex size-12 items-center justify-center rounded-full bg-wa-avatar-gray text-wa-avatar-gray-foreground">
            <UserRound className="size-6" />
          </span>
        )}
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-base font-medium">{name}</span>
          <span className="text-sm text-wa-bubble-meta">{expired ? "Invite expired" : "WhatsApp group invite"}</span>
        </span>
      </div>
      {!expired && onView && (
        <button
          type="button"
          onClick={onView}
          className="mt-1 h-11 w-full cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized hover:bg-wa-bubble-overlay dark:border-white/10"
        >
          View invite
        </button>
      )}
    </div>
  )
}

function ContactMessageAction({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "h-11 cursor-pointer text-sm font-medium text-wa-action-emphasized transition-colors hover:bg-wa-bubble-overlay",
        className
      )}
      {...props}
    />
  )
}

/* ---------------------------------- Poll --------------------------------- */

export type PollOption = { id: string; label: string; votes: number; voters?: React.ReactNode }

function PollMessage({
  className,
  question,
  options,
  selected = [],
  multiple = false,
  onVote,
  footer,
  ...props
}: React.ComponentProps<"div"> & {
  question: string
  options: PollOption[]
  selected?: string[]
  multiple?: boolean
  onVote?: (optionId: string) => void
  footer?: React.ReactNode
}) {
  const max = Math.max(1, ...options.map((o) => o.votes))
  return (
    <div data-slot="poll-message" className={cn("w-[min(336px,100%)] px-3 pt-2.5 pb-1", className)} {...props}>
      <div className="text-base leading-[21px] font-medium">{question}</div>
      <div className="mt-0.5 mb-2 text-xs text-wa-bubble-meta">
        {multiple ? "Select one or more" : "Select one"}
      </div>
      <div className="flex flex-col gap-3">
        {options.map((o) => {
          const checked = selected.includes(o.id)
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onVote?.(o.id)}
              className="flex cursor-pointer items-start gap-2.5 text-left"
            >
              <span
                className={cn(
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-wa-bubble-meta",
                  multiple ? "rounded-[5px]" : "rounded-full",
                  checked && "border-primary bg-primary text-primary-foreground"
                )}
              >
                {checked && (
                  <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                    <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 text-sm">{o.label}</span>
                  {o.voters}
                  <span className="text-sm text-wa-bubble-meta tabular-nums">{o.votes}</span>
                </span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-wa-bubble-meta/25">
                  <span
                    className="block h-full rounded-full bg-primary transition-[width] duration-[450ms]"
                    style={{ width: `${(o.votes / max) * 100}%` }}
                  />
                </span>
              </span>
            </button>
          )
        })}
      </div>
      {footer && <div className="mt-2 border-t border-black/10 pt-1 dark:border-white/10">{footer}</div>}
    </div>
  )
}

/* -------------------------------- Location ------------------------------- */

function LocationMessage({
  className,
  image,
  name,
  address,
  live = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Static map image. */
  image?: string
  name?: string
  address?: string
  live?: boolean
}) {
  return (
    <div data-slot="location-message" className={cn("w-[min(300px,100%)] p-[3px]", className)} {...props}>
      <div className="relative flex h-[150px] items-center justify-center overflow-hidden rounded-md bg-wa-avatar-teal">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
        )}
        <MapPin className="relative size-9 fill-destructive stroke-white drop-shadow" />
        {live && (
          <span className="absolute top-2 left-2 rounded-full bg-wa-inverse px-2 py-0.5 text-[11px] font-medium text-wa-inverse-foreground">
            Live location
          </span>
        )}
      </div>
      {(name || address) && (
        <div className="px-1.5 pt-1.5 pb-1">
          {name && <div className="truncate text-sm text-wa-link">{name}</div>}
          {address && <div className="line-clamp-2 text-xs text-wa-bubble-meta">{address}</div>}
        </div>
      )}
    </div>
  )
}

/* ----------------------------- Deleted message --------------------------- */

function DeletedMessage({
  className,
  children = "This message was deleted",
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="deleted-message"
      className={cn("inline-flex items-center gap-1.5 text-wa-bubble-meta italic", className)}
      {...props}
    >
      <Ban className="size-4 shrink-0" />
      {children}
    </span>
  )
}

/** "Forwarded" / "Forwarded many times" label at the top of a bubble. */
function ForwardedLabel({
  className,
  many = false,
  ...props
}: React.ComponentProps<"div"> & { many?: boolean }) {
  return (
    <div
      data-slot="forwarded-label"
      className={cn("flex items-center gap-1 px-[9px] pt-1.5 text-xs text-wa-bubble-meta italic", className)}
      {...props}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
        <path d="M9.5 3.5 14 8l-4.5 4.5V9.6C5.8 9.6 3.4 10.8 2 13.5 2.6 9.6 4.8 6.9 9.5 6.4V3.5Z" />
        {many && <path d="M6 3.5 1.5 8 6 12.5v-1.6L3.2 8 6 5.1V3.5Z" />}
      </svg>
      {many ? "Forwarded many times" : "Forwarded"}
    </div>
  )
}

export {
  COPY_LINK_TOAST,
  LinkSafetyContent,
  isSuspiciousUrl,
  GroupInviteMessage,
  DocumentMessage,
  LinkPreview,
  MessageLink,
  ContactMessage,
  ContactMessageAction,
  PollMessage,
  LocationMessage,
  DeletedMessage,
  ForwardedLabel,
}
