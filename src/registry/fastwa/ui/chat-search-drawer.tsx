"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import {
  IcCalendarMonth,
  IcClose,
  IcHistory,
  IcSearch,
} from "@/registry/fastwa/lib/icons"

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

type ChatSearchContextValue = {
  query: string
  onQueryChange: (query: string) => void
  results: SearchHit[]
  onSelect?: (hit: SearchHit) => void
}

const ChatSearchContext = React.createContext<ChatSearchContextValue | null>(
  null
)

function useChatSearch() {
  const context = React.useContext(ChatSearchContext)
  if (!context)
    throw new Error("ChatSearch parts must be used in a <ChatSearchDrawer>")
  return context
}

/**
 * "Search messages" drawer body: search field with date filter, hint
 * text and result rows (date + highlighted snippet).
 *
 * Pass the parts as children to arrange it yourself.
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
  children,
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
    <ChatSearchContext value={{ query, onQueryChange, results, onSelect }}>
      <div
        data-slot="chat-search-drawer"
        className={cn("flex h-full min-h-0 flex-col", className)}
        {...props}
      >
        {children ?? (
          <>
            <div className="flex items-center gap-2 px-4 py-2">
              {onPickDate && <ChatSearchDateButton onClick={onPickDate} />}
              <ChatSearchInput autoFocus />
            </div>
            <ChatSearchContent>
              {!query && recent?.length ? (
                <RecentSearches
                  recent={recent}
                  onPick={onQueryChange}
                  onClear={onClearRecent}
                  confirming={confirmingClear}
                  onConfirmingChange={onConfirmingClearChange}
                />
              ) : !query ? (
                <ChatSearchHint>
                  Search for messages{title ? ` with ${title}` : ""}.
                </ChatSearchHint>
              ) : (
                <ChatSearchResults />
              )}
            </ChatSearchContent>
          </>
        )}
      </div>
    </ChatSearchContext>
  )
}

function ChatSearchDateButton({
  className,
  children = <IcCalendarMonth className="size-5" />,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="chat-search-date-button"
      aria-label="Search by date"
      title="Jump to date"
      className={cn(
        "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

/** Search field. `className` goes to the pill, everything else to the input. */
function ChatSearchInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { query, onQueryChange } = useChatSearch()
  return (
    <div
      data-slot="chat-search-input"
      className={cn(
        "flex h-10 flex-1 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2",
        className
      )}
    >
      <IcSearch className="size-5 shrink-0 text-muted-foreground" />
      <input
        placeholder="Search…"
        className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
        {...props}
        value={query}
        onChange={(e) => {
          onChange?.(e)
          onQueryChange(e.target.value)
        }}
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
  )
}

/** The part that scrolls. */
function ChatSearchContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-search-content"
      className={cn("min-h-0 flex-1 overflow-y-auto", className)}
      {...props}
    />
  )
}

/** Centered text in place of the results. */
function ChatSearchHint({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chat-search-hint"
      className={cn(
        "px-8 py-10 text-center text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A row per result, or `empty`. */
function ChatSearchResults({
  empty = "No messages found.",
}: {
  empty?: React.ReactNode
}) {
  const { results } = useChatSearch()
  if (results.length === 0) return <ChatSearchHint>{empty}</ChatSearchHint>
  return results.map((r) => <ChatSearchResult key={r.id} hit={r} />)
}

/** Date and text of a message, with the search highlighted. `children` replace them. */
function ChatSearchResult({
  className,
  hit: r,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button"> & { hit: SearchHit }) {
  const { query, onSelect } = useChatSearch()
  return (
    <button
      type="button"
      data-slot="chat-search-result"
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) onSelect?.(r)
      }}
      className={cn(
        "mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer flex-col gap-1 rounded-xl px-4 py-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="text-xs text-muted-foreground">{r.date}</span>
          <span className="line-clamp-2 text-sm">
            {r.author && (
              <span className="text-muted-foreground">{r.author}: </span>
            )}
            <Highlight text={r.text} query={query} />
          </span>
        </>
      )}
    </button>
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

export {
  ChatSearchDrawer,
  Highlight,
  useChatSearch,
  ChatSearchDateButton,
  ChatSearchInput,
  ChatSearchContent,
  ChatSearchHint,
  ChatSearchResults,
  ChatSearchResult,
}
