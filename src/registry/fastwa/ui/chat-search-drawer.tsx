"use client"

import * as React from "react"
import { IcCalendarMonth } from "@/registry/fastwa/icons/ic-calendar-month"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcHistory } from "@/registry/fastwa/icons/ic-history"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"

import { cn } from "@/lib/utils"

export type SearchHit = {
  id: string
  date: React.ReactNode
  text: string
  author?: React.ReactNode
}

/** Bold every case-insensitive occurrence of `query` in `text`. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>
  const parts = text.split(
    new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig")
  )
  return (
    <>
      {parts.map((p, i) =>
        p.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="bg-transparent font-semibold text-wa-action-emphasized"
          >
            {p}
          </mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  )
}

/**
 * "Search messages" drawer body: search field with date filter, hint
 * text and result rows (date + highlighted snippet).
 */
function ChatSearchDrawer({
  className,
  query,
  onQueryChange,
  results,
  onSelect,
  onPickDate,
  title,
  recent,
  onClearRecent,
  confirmingClear = false,
  onConfirmingClearChange,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect" | "results"> & {
  /** Previous queries, shown before typing. */
  recent?: string[]
  onClearRecent?: () => void
  /** Shows "Clear search history?" over the previous queries. */
  confirmingClear?: boolean
  onConfirmingClearChange?: (confirming: boolean) => void
  query: string
  onQueryChange: (q: string) => void
  results: SearchHit[]
  onSelect?: (hit: SearchHit) => void
  onPickDate?: () => void
  /** Chat name for the empty hint. */
  title?: string
}) {
  return (
    <div
      data-slot="chat-search-drawer"
      className={cn("flex h-full min-h-0 flex-col", className)}
      {...props}
    >
      <div className="flex items-center gap-2 px-4 py-2">
        {onPickDate && (
          <button
            type="button"
            aria-label="Search by date"
            title="Jump to date"
            onClick={onPickDate}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
          >
            <IcCalendarMonth className="size-5" />
          </button>
        )}
        <div className="flex h-10 flex-1 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2">
          <IcSearch className="size-5 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search…"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => onQueryChange("")}
              className="cursor-pointer text-muted-foreground"
            >
              <IcClose className="size-5" />
            </button>
          )}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {!query && recent?.length ? (
          <RecentSearches
            recent={recent}
            onPick={onQueryChange}
            onClear={onClearRecent}
            confirming={confirmingClear}
            onConfirmingChange={onConfirmingClearChange}
          />
        ) : !query ? (
          <p className="px-8 py-10 text-center text-sm text-muted-foreground">
            Search for messages{title ? ` with ${title}` : ""}.
          </p>
        ) : results.length === 0 ? (
          <p className="px-8 py-10 text-center text-sm text-muted-foreground">
            No messages found.
          </p>
        ) : (
          results.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelect?.(r)}
              className="mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer flex-col gap-1 rounded-xl px-4 py-3 text-left transition-colors hover:bg-wa-highlight"
            >
              <span className="text-xs text-muted-foreground">{r.date}</span>
              <span className="line-clamp-2 text-sm">
                {r.author && (
                  <span className="text-muted-foreground">{r.author}: </span>
                )}
                <Highlight text={r.text} query={query} />
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  )
}

function RecentSearches({
  recent,
  onPick,
  onClear,
  confirming,
  onConfirmingChange,
}: {
  recent: string[]
  onPick: (q: string) => void
  onClear?: () => void
  confirming: boolean
  onConfirmingChange?: (confirming: boolean) => void
}) {
  return (
    <div data-slot="recent-searches" className="flex flex-col">
      <div className="flex items-center justify-between px-6 pt-3 pb-1">
        <span className="text-sm text-wa-action-emphasized">
          Recent searches
        </span>
        {onClear && (
          <button
            type="button"
            onClick={() => onConfirmingChange?.(true)}
            className="cursor-pointer text-sm text-wa-action-emphasized hover:underline"
          >
            Clear all
          </button>
        )}
      </div>
      {confirming && (
        <div
          role="alertdialog"
          aria-label="Clear search history?"
          className="mx-4 my-2 flex flex-col gap-2 rounded-xl bg-wa-wash p-3 text-sm"
        >
          <span className="font-medium">Clear search history?</span>
          <span className="text-muted-foreground">
            You won&apos;t be able to undo this.
          </span>
          <span className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => onConfirmingChange?.(false)}
              className="cursor-pointer px-2 text-wa-action-emphasized"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirmingChange?.(false)
                onClear?.()
              }}
              className="cursor-pointer px-2 font-medium text-wa-action-emphasized"
            >
              Clear all
            </button>
          </span>
        </div>
      )}
      {recent.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => onPick(q)}
          className="mx-3 flex h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm hover:bg-wa-highlight"
        >
          <IcHistory className="size-4 text-muted-foreground" />
          {q}
        </button>
      ))}
    </div>
  )
}

export { ChatSearchDrawer, Highlight }
