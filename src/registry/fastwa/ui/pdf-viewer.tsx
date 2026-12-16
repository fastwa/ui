"use client"

import * as React from "react"
import {
  IcChevronLeft,
  IcChevronRight,
  IcClose,
  IcContentCopy,
  IcDelete,
  IcExpandLess,
  IcExpandMore,
  IcFormatInkHighlighter,
  IcFormatStrikethrough,
  IcFormatUnderlined,
  IcSearch,
  IcZoomIn,
  IcZoomOut,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/fastwa/ui/tooltip"

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3]

function ToolButton({
  label,
  side = "left",
  ...props
}: React.ComponentProps<typeof Button> & {
  label: string
  side?: "left" | "bottom"
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={label} {...props} />
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  )
}

type PdfMatch = { page: number }

/**
 * Page, zoom and find bar of a PdfViewer. `onSearch` returns one entry per
 * match and runs 300ms after typing; without it there is no find bar.
 */
function usePdfViewer({
  pageCount,
  onSearch,
}: {
  pageCount: number
  onSearch?: (query: string) => PdfMatch[] | Promise<PdfMatch[]>
}) {
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const [page, setPage] = React.useState(1)
  const [zoom, setZoom] = React.useState(1)
  const [searching, setSearching] = React.useState(false)

  const goTo = (n: number) => {
    const next = Math.min(pageCount, Math.max(1, n))
    const el = scrollerRef.current?.querySelector<HTMLElement>(
      `[data-page="${next}"]`
    )
    if (el) scrollerRef.current!.scrollTop = el.offsetTop - 16
    setPage(next)
  }

  const onScroll = () => {
    const root = scrollerRef.current
    if (!root) return
    const middle = root.scrollTop + root.clientHeight / 2
    let current = 1
    for (const el of root.querySelectorAll<HTMLElement>("[data-page]"))
      if (el.offsetTop <= middle) current = Number(el.dataset.page)
    setPage(current)
  }

  const zoomBy = (dir: 1 | -1) =>
    setZoom(
      (z) =>
        ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, ZOOMS.indexOf(z) + dir))]
    )

  const [query, setQuery] = React.useState("")
  const [matches, setMatches] = React.useState<PdfMatch[] | null>(null)
  const [index, setIndex] = React.useState(0)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const run = React.useRef(0)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const change = (text: string) => {
    setQuery(text)
    clearTimeout(timer.current)
    const id = ++run.current
    if (!text.trim()) {
      setMatches(null)
      return
    }
    timer.current = setTimeout(async () => {
      const found = await onSearch!(text.trim())
      // A newer search started meanwhile.
      if (id !== run.current) return
      setMatches(found)
      setIndex(0)
      if (found[0]) goTo(found[0].page)
    }, 300)
  }
  const move = (dir: 1 | -1) => {
    if (!matches?.length) return
    const next = (index + dir + matches.length) % matches.length
    setIndex(next)
    goTo(matches[next].page)
  }

  return {
    pageCount,
    scrollerRef,
    page,
    goTo,
    onScroll,
    zoom,
    zoomBy,
    searching,
    setSearching,
    search: onSearch && {
      query,
      onQueryChange: change,
      matches,
      index,
      onMove: move,
    },
  }
}

/**
 * In-app PDF viewer. It draws the pages, the find bar and the
 * floating panel; the content is yours: draw them with pdf.js (or any renderer) in
 * `renderPage`, at `scale`.
 */
function PdfViewer({
  className,
  state: {
    pageCount,
    scrollerRef: scroller,
    page,
    goTo,
    onScroll,
    zoom,
    zoomBy,
    searching,
    setSearching,
    search,
  },
  renderPage,
  pageSize = { width: 612, height: 792 },
  ...props
}: React.ComponentProps<"div"> & {
  /** From `usePdfViewer({ pageCount, onSearch })`. */
  state: ReturnType<typeof usePdfViewer>
  renderPage: (page: number, scale: number) => React.ReactNode
  /** Page size in CSS pixels at 100%. */
  pageSize?: { width: number; height: number }
}) {
  return (
    <div
      data-slot="pdf-viewer"
      className={cn(
        "relative flex min-h-0 flex-col overflow-hidden bg-wa-surface-emphasized",
        className
      )}
      onKeyDown={(e) => {
        if (search && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
          e.preventDefault()
          setSearching(true)
        }
      }}
      {...props}
    >
      <div
        ref={scroller}
        onScroll={onScroll}
        tabIndex={0}
        role="document"
        aria-label="PDF content"
        className="relative flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        {Array.from({ length: pageCount }, (_, i) => (
          <div
            key={i}
            data-page={i + 1}
            className="mx-auto shrink-0 overflow-hidden bg-white text-[#0a0a0a] shadow-wa-bubble"
            style={{
              width: pageSize.width * zoom,
              height: pageSize.height * zoom,
            }}
          >
            {renderPage(i + 1, zoom)}
          </div>
        ))}
      </div>
      {search && !searching && (
        <div className="absolute end-4 top-2">
          <ToolButton
            label="Search text in document"
            side="bottom"
            onClick={() => setSearching(true)}
            className="bg-popover shadow-wa-menu"
          >
            <IcSearch />
          </ToolButton>
        </div>
      )}
      {search && searching && (
        <PdfSearch {...search} onClose={() => setSearching(false)} />
      )}
      <PdfPager
        page={page}
        pageCount={pageCount}
        onPageChange={goTo}
        onZoomIn={() => zoomBy(1)}
        onZoomOut={() => zoomBy(-1)}
        canZoomIn={zoom < ZOOMS[ZOOMS.length - 1]}
        canZoomOut={zoom > ZOOMS[0]}
      />
    </div>
  )
}

/** Floating vertical panel: editable page number, last page, paging and zoom. */
function PdfPager({
  className,
  page,
  pageCount,
  onPageChange,
  onZoomIn,
  onZoomOut,
  canZoomIn = true,
  canZoomOut = true,
  ...props
}: React.ComponentProps<"div"> & {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  onZoomIn: () => void
  onZoomOut: () => void
  canZoomIn?: boolean
  canZoomOut?: boolean
}) {
  const rule = <span className="h-px w-8 bg-input" />
  return (
    <div
      data-slot="pdf-pager"
      className={cn(
        "absolute end-4 bottom-4 flex w-14 flex-col items-center gap-2 rounded-2xl bg-popover p-2 shadow-wa-menu ring-1 ring-border",
        className
      )}
      {...props}
    >
      <PdfPageInput
        page={page}
        pageCount={pageCount}
        onPageChange={onPageChange}
      />
      <ToolButton
        label="Go to last page"
        onClick={() => onPageChange(pageCount)}
      >
        <span className="text-sm font-normal">{pageCount}</span>
      </ToolButton>
      {rule}
      <ToolButton
        label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <IcExpandLess />
      </ToolButton>
      <ToolButton
        label="Next page"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <IcExpandMore />
      </ToolButton>
      {rule}
      <ToolButton label="Zoom in" disabled={!canZoomIn} onClick={onZoomIn}>
        <IcZoomIn />
      </ToolButton>
      <ToolButton label="Zoom out" disabled={!canZoomOut} onClick={onZoomOut}>
        <IcZoomOut />
      </ToolButton>
    </div>
  )
}

/** Page number. Enter goes to the typed page; leaving the field brings the current one back. */
function PdfPageInput({
  className,
  page,
  pageCount,
  onPageChange,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}) {
  return (
    // The browser holds the text being typed; a new page brings a new field.
    <input
      key={page}
      data-slot="pdf-page-input"
      inputMode="numeric"
      aria-label="Current page"
      defaultValue={page}
      onFocus={(e) => {
        onFocus?.(e)
        e.target.select()
      }}
      onBlur={(e) => {
        onBlur?.(e)
        e.target.value = String(page)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented || e.key !== "Enter") return
        const n = parseInt(e.currentTarget.value, 10)
        if (n >= 1 && n <= pageCount) onPageChange(n)
        e.currentTarget.blur()
      }}
      className={cn(
        "size-10 rounded-lg bg-transparent text-center text-sm font-medium ring-1 ring-input outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  )
}

/** Find bar: Enter moves on, Shift + Enter goes back, Escape closes. */
function PdfSearch({
  className,
  query,
  onQueryChange,
  matches,
  index,
  onMove,
  onClose,
  ...props
}: React.ComponentProps<"div"> & {
  query: string
  onQueryChange: (query: string) => void
  /** null before the first search. */
  matches: PdfMatch[] | null
  /** Match on screen. */
  index: number
  onMove: (direction: 1 | -1) => void
  onClose: () => void
}) {
  return (
    <div
      role="search"
      data-slot="pdf-search"
      className={cn(
        "absolute end-2 top-2 z-10 w-[min(440px,calc(100%-16px))] rounded-2xl bg-popover p-4 shadow-wa-menu ring-1 ring-border",
        className
      )}
      {...props}
    >
      <div className="flex h-10 items-center rounded-full ps-3 ring-1 ring-input ring-inset focus-within:ring-2 focus-within:ring-ring">
        <IcSearch
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground"
        />
        <PdfSearchInput
          autoFocus
          value={query}
          onValueChange={onQueryChange}
          onMove={onMove}
          onClose={onClose}
        />
        <span
          role="status"
          className="text-sm whitespace-nowrap text-muted-foreground tabular-nums"
        >
          {matches && `${matches.length ? index + 1 : 0}/${matches.length}`}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Previous result"
          disabled={!matches?.length}
          onClick={() => onMove(-1)}
        >
          <IcChevronLeft className="rtl:-scale-x-100" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Next result"
          disabled={!matches?.length}
          onClick={() => onMove(1)}
        >
          <IcChevronRight className="rtl:-scale-x-100" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
        >
          <IcClose />
        </Button>
      </div>
    </div>
  )
}

/** Text to find: Enter moves on, Shift + Enter goes back, Escape closes. */
function PdfSearchInput({
  className,
  value,
  onValueChange,
  onMove,
  onClose,
  onChange,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  value: string
  onValueChange: (value: string) => void
  onMove: (direction: 1 | -1) => void
  onClose: () => void
}) {
  return (
    <input
      data-slot="pdf-search-input"
      placeholder="Search text in document"
      aria-label="Search text in document"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-2 text-sm caret-primary outline-none placeholder:text-muted-foreground",
        className
      )}
      {...props}
      value={value}
      onChange={(e) => {
        onChange?.(e)
        onValueChange(e.target.value)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        if (e.key === "Enter") {
          e.preventDefault()
          onMove(e.shiftKey ? -1 : 1)
        } else if (e.key === "Escape") {
          e.preventDefault()
          e.stopPropagation()
          onClose()
        }
      }}
    />
  )
}

type PdfAnnotation = "highlight" | "underline" | "strikethrough"
const annotationColors = ["#ffd279", "#71eb85", "#53bdeb", "#ff72a1", "#fb5061"]

/** Menu over selected text: copy, colour row, highlight, underline, strikethrough, delete. */
function PdfSelectionMenu({
  className,
  color,
  onColorChange,
  onCopy,
  onAnnotate,
  onDelete,
  ...props
}: Omit<React.ComponentProps<"div">, "onCopy"> & {
  color: string
  onColorChange: (color: string) => void
  onCopy: () => void
  onAnnotate: (kind: PdfAnnotation) => void
  /** Only for an existing annotation. */
  onDelete?: () => void
}) {
  const item =
    "flex w-full cursor-pointer items-center gap-2 rounded-[10px] px-4 py-3 text-sm leading-5 outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&_svg]:size-6 [&_svg]:text-muted-foreground"
  return (
    <div
      data-slot="pdf-selection-menu"
      className={cn(
        "w-56 rounded-2xl bg-popover p-1 shadow-wa-menu ring-1 ring-border",
        className
      )}
      {...props}
    >
      <button type="button" className={item} onClick={onCopy}>
        <IcContentCopy /> Copy text
      </button>
      <div
        role="radiogroup"
        aria-label="Annotation color"
        className="flex gap-1 px-2 py-1"
      >
        {annotationColors.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={c === color}
            aria-label={c}
            onClick={() => onColorChange(c)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring aria-checked:ring-2 aria-checked:ring-primary aria-checked:ring-inset"
          >
            <span
              className="size-5 rounded-full shadow-[inset_0_0_0_1px_var(--input)]"
              style={{ background: c }}
            />
          </button>
        ))}
      </div>
      <button
        type="button"
        className={item}
        onClick={() => onAnnotate("highlight")}
      >
        <IcFormatInkHighlighter /> Highlight
      </button>
      <button
        type="button"
        className={item}
        onClick={() => onAnnotate("underline")}
      >
        <IcFormatUnderlined /> Underline
      </button>
      <button
        type="button"
        className={item}
        onClick={() => onAnnotate("strikethrough")}
      >
        <IcFormatStrikethrough /> Strikethrough
      </button>
      {onDelete && (
        <button
          type="button"
          className={cn(
            item,
            "hover:bg-destructive/10 hover:text-wa-negative-emphasized hover:[&_svg]:text-wa-negative-emphasized"
          )}
          onClick={onDelete}
        >
          <IcDelete /> Delete
        </button>
      )}
    </div>
  )
}

export {
  PdfViewer,
  usePdfViewer,
  PdfPager,
  PdfSearch,
  PdfSearchInput,
  PdfPageInput,
  PdfSelectionMenu,
  type PdfAnnotation,
  type PdfMatch,
}
