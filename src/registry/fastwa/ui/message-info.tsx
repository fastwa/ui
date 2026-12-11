import * as React from "react"

import { cn } from "@/lib/utils"
import { MessageStatus } from "@/registry/fastwa/ui/message-status"

export type ReceiptEntry = {
  id: string
  name: string
  avatar?: React.ReactNode
  time: React.ReactNode
}

/**
 * Body of the "Message info" drawer: the message preview on the
 * wallpaper, then "Read by" / "Delivered to" sections (groups) or the
 * read/delivered timestamps (1:1).
 */
function MessageInfo({
  className,
  preview,
  read = [],
  delivered = [],
  readAt,
  deliveredAt,
  ...props
}: React.ComponentProps<"div"> & {
  /** Usually a MessageBubble. */
  preview: React.ReactNode
  read?: ReceiptEntry[]
  delivered?: ReceiptEntry[]
  readAt?: React.ReactNode
  deliveredAt?: React.ReactNode
}) {
  const group = read.length > 0 || delivered.length > 0
  return (
    <div data-slot="message-info" className={cn("flex flex-col", className)} {...props}>
      <div className="flex flex-col bg-wa-chat-wallpaper px-8 py-6">{preview}</div>
      {group ? (
        <>
          <ReceiptSection status="read" title="Read by" entries={read} />
          <ReceiptSection status="delivered" title="Delivered to" entries={delivered} />
        </>
      ) : (
        <div className="flex flex-col">
          <ReceiptRow status="read" title="Read" time={readAt ?? "—"} />
          <ReceiptRow status="delivered" title="Delivered" time={deliveredAt ?? "—"} />
        </div>
      )}
    </div>
  )
}

function ReceiptRow({ status, title, time }: { status: "read" | "delivered"; title: string; time: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 border-b-8 border-wa-wash px-6 py-4">
      <MessageStatus status={status} className="mt-1" />
      <div className="flex flex-col">
        <span className="text-base">{title}</span>
        <span className="text-sm text-muted-foreground">{time}</span>
      </div>
    </div>
  )
}

function ReceiptSection({
  status,
  title,
  entries,
}: {
  status: "read" | "delivered"
  title: string
  entries: ReceiptEntry[]
}) {
  return (
    <section className="border-b-8 border-wa-wash py-2">
      <h3 className="flex items-center gap-3 px-6 py-3 text-sm text-muted-foreground">
        <MessageStatus status={status} />
        {title}
      </h3>
      {entries.length === 0 ? (
        <p className="px-6 pb-3 text-sm text-muted-foreground">…</p>
      ) : (
        entries.map((e) => (
          <div key={e.id} className="mx-3 flex h-[68px] items-center gap-3 rounded-xl px-3">
            {e.avatar}
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-base">{e.name}</span>
              <span className="text-sm text-muted-foreground">{e.time}</span>
            </div>
          </div>
        ))
      )}
    </section>
  )
}

export { MessageInfo }
