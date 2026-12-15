"use client"

import * as React from "react"
import { Clock, Copy, Crop, Download, Grip, Pencil, Plus, Redo2, Smile, Square, Undo2, WandSparkles, X } from "lucide-react"

import { cn } from "@/lib/utils"

/** Coordinates are normalised to the image box (0–1). */
export type MediaAnnotation =
  | { id: string; kind: "stroke"; color: string; points: [number, number][] }
  | { id: string; kind: "text"; color: string; x: number; y: number; text: string }

export type ComposerMedia = {
  id: string
  src: string
  type: "image" | "video" | "document"
  name?: string
  caption?: string
  annotations?: MediaAnnotation[]
  /** Send as view once (WAWebAttachMediaViewOnce). */
  viewOnce?: boolean
  /** Send in HD (images and videos). */
  hd?: boolean
}

/** Editing tools without built-in behaviour: they are reported through `onTool`. */
export type MediaComposerTool = "rotate" | "enhance" | "shape" | "blur" | "emoji" | "sticker"

/* Cursors from WhatsApp Web's PDF annotation UI (WAWebTPPdfViewerClientCustomUX):
 * dark glyphs with a white outline so they read on any image. */
const svgCursor = (svg: string, x: number, y: number, fallback: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fallback}`

const ANNOTATION_CURSORS = {
  pen: svgCursor(
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="#111b21" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"/></svg>',
    3,
    21,
    "crosshair"
  ),
  text: svgCursor(
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M10 5h4M12 5v14M10 19h4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><path d="M10 5h4M12 5v14M10 19h4" fill="none" stroke="#111b21" stroke-width="1.4" stroke-linecap="round"/></svg>',
    12,
    12,
    "text"
  ),
} as const

const PALETTE = ["#ffffff", "#111b21", "#21c063", "#ffd279", "#ea0038", "#53bdeb", "#a791ff"]

let annotationSeq = 0
const nextId = () => `a${Date.now().toString(36)}${annotationSeq++}`

/** Image preview with a drawing/text layer. */
function AnnotatedImage({
  src,
  annotations,
  tool,
  color,
  onChange,
}: {
  src: string
  annotations: MediaAnnotation[]
  tool: "draw" | "text" | null
  color: string
  onChange: (next: MediaAnnotation[]) => void
}) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const drawing = React.useRef<string | null>(null)
  const [editing, setEditing] = React.useState<string | null>(null)

  const point = (e: React.PointerEvent): [number, number] => {
    const r = boxRef.current!.getBoundingClientRect()
    return [
      Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
      Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
    ]
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (tool === "draw") {
      e.currentTarget.setPointerCapture(e.pointerId)
      const id = nextId()
      drawing.current = id
      onChange([...annotations, { id, kind: "stroke", color, points: [point(e)] }])
    } else if (tool === "text") {
      const [x, y] = point(e)
      const id = nextId()
      onChange([...annotations, { id, kind: "text", color, x, y, text: "" }])
      setEditing(id)
      e.preventDefault()
    }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const id = drawing.current
    if (!id) return
    const p = point(e)
    onChange(annotations.map((a) => (a.id === id && a.kind === "stroke" ? { ...a, points: [...a.points, p] } : a)))
  }
  const endStroke = () => {
    drawing.current = null
  }

  return (
    <div
      ref={boxRef}
      className="relative max-h-full max-w-full touch-none select-none"
      style={{ cursor: tool ? ANNOTATION_CURSORS[tool === "draw" ? "pen" : "text"] : undefined }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endStroke}
      onPointerCancel={endStroke}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" draggable={false} className="block max-h-[min(60vh,100%)] max-w-full rounded-md object-contain shadow-wa-bubble" />
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        {annotations.map((a) =>
          a.kind === "stroke" ? (
            <polyline
              key={a.id}
              points={a.points.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none"
              stroke={a.color}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ) : null
        )}
      </svg>
      {annotations.map((a) =>
        a.kind === "text" ? (
          <div
            key={a.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${a.x * 100}%`, top: `${a.y * 100}%` }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {editing === a.id ? (
              <input
                autoFocus
                value={a.text}
                onChange={(e) => onChange(annotations.map((x) => (x.id === a.id ? { ...a, text: e.target.value } : x)))}
                onBlur={() => {
                  setEditing(null)
                  if (!a.text.trim()) onChange(annotations.filter((x) => x.id !== a.id))
                }}
                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                className="field-sizing-content min-w-8 bg-transparent text-center text-2xl font-semibold outline-none [text-shadow:0_1px_3px_rgba(0,0,0,.5)]"
                style={{ color: a.color }}
              />
            ) : (
              <button
                type="button"
                onClick={() => setEditing(a.id)}
                className="cursor-text text-2xl font-semibold whitespace-nowrap [text-shadow:0_1px_3px_rgba(0,0,0,.5)]"
                style={{ color: a.color }}
              >
                {a.text}
              </button>
            )}
          </div>
        ) : null
      )}
    </div>
  )
}

/**
 * "Send media" screen that replaces the conversation after picking files:
 * editing toolbar, large preview, caption field, thumbnails strip with
 * "+" to add more, and the send button.
 */
function MediaComposer({
  className,
  items,
  onItemsChange,
  onAdd,
  onClose,
  onSend,
  onSchedule,
  onTool,
  recipient,
  ...props
}: React.ComponentProps<"div"> & {
  items: ComposerMedia[]
  onItemsChange?: (items: ComposerMedia[]) => void
  onAdd?: () => void
  onClose?: () => void
  onSend?: (items: ComposerMedia[]) => void
  /** Clock next to the send button (schedule message). */
  onSchedule?: (items: ComposerMedia[]) => void
  /** Rotate, enhance, shapes, blur, emoji and sticker tools. */
  onTool?: (tool: MediaComposerTool, item: ComposerMedia) => void
  /** Name shown next to the send button. */
  recipient?: React.ReactNode
}) {
  const [activeId, setActiveId] = React.useState(items[0]?.id)
  const active = items.find((i) => i.id === activeId) ?? items[0]
  const [tool, setTool] = React.useState<"draw" | "text" | null>(null)
  const [color, setColor] = React.useState(PALETTE[0])
  const annotations = active?.annotations ?? []
  // Undone annotations per item, for redo; any new edit clears them.
  const [redo, setRedo] = React.useState<Record<string, MediaAnnotation[]>>({})
  const redoStack = (active && redo[active.id]) || []

  const [voNux, setVoNux] = React.useState(false)
  const [voNuxSeen, setVoNuxSeen] = React.useState(false)
  const [voToast, setVoToast] = React.useState<string | null>(null)
  React.useEffect(() => {
    if (!voToast) return
    const t = setTimeout(() => setVoToast(null), 2000)
    return () => clearTimeout(t)
  }, [voToast])
  const update = (patch: Partial<ComposerMedia>) =>
    onItemsChange?.(items.map((i) => (i.id === active?.id ? { ...i, ...patch } : i)))

  const toolCls =
    "flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight [&_svg]:size-5"

  return (
    <div
      data-slot="media-composer"
      className={cn("flex h-full min-h-0 flex-col bg-wa-wash duration-200 animate-in fade-in-0 slide-in-from-bottom-4", className)}
      {...props}
    >
      <header className="flex h-16 shrink-0 items-center gap-1 px-4">
        <div className="flex flex-1 items-center gap-1">
          <button type="button" aria-label="Close" onClick={onClose} className={cn(toolCls, "bg-wa-highlight")}>
            <X className="!size-6" />
          </button>
          {active?.type === "image" && (
            <>
              <button
                type="button"
                aria-label="Undo"
                disabled={annotations.length === 0}
                onClick={() => {
                  const last = annotations[annotations.length - 1]
                  update({ annotations: annotations.slice(0, -1) })
                  setRedo((r) => ({ ...r, [active.id]: [...redoStack, last] }))
                }}
                className={cn(toolCls, "disabled:cursor-default disabled:opacity-40")}
              >
                <Undo2 />
              </button>
              <button
                type="button"
                aria-label="Redo"
                disabled={redoStack.length === 0}
                onClick={() => {
                  update({ annotations: [...annotations, redoStack[redoStack.length - 1]] })
                  setRedo((r) => ({ ...r, [active.id]: redoStack.slice(0, -1) }))
                }}
                className={cn(toolCls, "disabled:cursor-default disabled:opacity-40")}
              >
                <Redo2 />
              </button>
            </>
          )}
        </div>
        {active?.type === "image" && (
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Crop and rotate" onClick={() => onTool?.("rotate", active)} className={toolCls}><Crop /></button>
            <button type="button" aria-label="Enhance" onClick={() => onTool?.("enhance", active)} className={toolCls}><WandSparkles /></button>
            <button
              type="button"
              aria-label="Draw"
              aria-pressed={tool === "draw"}
              onClick={() => setTool(tool === "draw" ? null : "draw")}
              className={cn(toolCls, tool === "draw" && "bg-wa-highlight text-wa-action-emphasized")}
            >
              <Pencil />
            </button>
            <button
              type="button"
              aria-label="Text"
              aria-pressed={tool === "text"}
              onClick={() => setTool(tool === "text" ? null : "text")}
              className={cn(toolCls, "text-base font-medium", tool === "text" && "bg-wa-highlight text-wa-action-emphasized")}
            >
              Aa
            </button>
            <button type="button" aria-label="Shapes" onClick={() => onTool?.("shape", active)} className={toolCls}><Square /></button>
            <button type="button" aria-label="Blur" onClick={() => onTool?.("blur", active)} className={toolCls}><Grip /></button>
            <button type="button" aria-label="Emoji" onClick={() => onTool?.("emoji", active)} className={toolCls}><Smile /></button>
            <button type="button" aria-label="Sticker" onClick={() => onTool?.("sticker", active)} className={toolCls}><StickerGlyph /></button>
            <button
              type="button"
              aria-label={active.hd ? "Send in standard quality" : "Send in HD"}
              aria-pressed={!!active.hd}
              onClick={() => update({ hd: !active.hd })}
              className={cn(toolCls, active.hd && "text-wa-action-emphasized")}
            >
              <span
                className={cn(
                  "flex h-[18px] items-center rounded-[4px] border-[1.5px] border-current px-[3px] text-[10px] leading-none font-bold",
                  !active.hd && "opacity-60"
                )}
              >
                HD
              </span>
            </button>
            {tool && (
              <div className="ml-2 flex items-center gap-1.5 duration-150 animate-in fade-in-0 zoom-in-95">
                {PALETTE.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Colour ${c}`}
                    aria-pressed={color === c}
                    onClick={() => setColor(c)}
                    className={cn(
                      "size-5 cursor-pointer rounded-full ring-1 ring-black/15 transition-transform",
                      color === c && "scale-125 ring-2 ring-primary ring-offset-1 ring-offset-wa-wash"
                    )}
                    style={{ background: c }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        <div className="flex flex-1 items-center justify-end gap-1">
          {active?.type === "image" && (
            <>
              <button
                type="button"
                aria-label="Copy"
                onClick={async () => {
                  try {
                    const blob = await (await fetch(active.src)).blob()
                    await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })])
                  } catch {
                    // Clipboard images need a secure context and a supported type.
                  }
                }}
                className={toolCls}
              >
                <Copy />
              </button>
              <a aria-label="Download" href={active.src} download={active.name ?? "image"} className={toolCls}>
                <Download />
              </a>
            </>
          )}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 items-center justify-center px-10 py-4">
        {active?.type === "image" ? (
          <AnnotatedImage
            key={active.id}
            src={active.src}
            annotations={annotations}
            tool={tool}
            color={color}
            onChange={(next) => {
              update({ annotations: next })
              if (redoStack.length) setRedo((r) => ({ ...r, [active.id]: [] }))
            }}
          />
        ) : active?.type === "video" ? (
          <video key={active.id} src={active.src} controls className="max-h-full max-w-full rounded-md" />
        ) : active ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex h-24 w-[72px] items-end justify-center rounded-md bg-wa-avatar-gray-foreground pb-2 text-xs font-bold text-white uppercase">
              {active.name?.split(".").pop()}
            </span>
            <span className="text-sm">{active.name}</span>
            <span className="text-xs text-muted-foreground">No preview available</span>
          </div>
        ) : null}
      </div>

      <div className="relative mx-auto flex w-full max-w-[680px] shrink-0 items-center gap-2 px-6">
        {voToast && (
          <span role="status" className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-foreground/85 px-3 py-1.5 text-sm whitespace-nowrap text-background">
            {voToast}
          </span>
        )}
        <div className="relative min-w-0 flex-1">
          <input
            value={active?.caption ?? ""}
            onChange={(e) => update({ caption: e.target.value })}
            placeholder="Add a caption"
            className="h-11 w-full rounded-lg bg-wa-composer ps-4 pe-12 text-lg outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
          <button
            type="button"
            aria-label="Emoji"
            onClick={() => active && onTool?.("emoji", active)}
            className="absolute end-1.5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
          >
            <Smile className="size-6" />
          </button>
        </div>
        {active && active.type !== "document" && (
          <button
            type="button"
            aria-label={active.viewOnce ? "Turn off view once" : "Turn on view once"}
            aria-pressed={!!active.viewOnce}
            onClick={() => {
              if (!voNuxSeen) return setVoNux(true)
              const on = !active.viewOnce
              update({ viewOnce: on })
              setVoToast(on ? (active.type === "video" ? "Video set to view once" : "Photo set to view once") : null)
            }}
            className="ms-2 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight"
          >
            {active.viewOnce ? <ViewOnceFilledGlyph /> : <ViewOnceGlyph />}
          </button>
        )}
        {voNux && (
          /* WAWebAttachMediaViewOnceNux */
          <div role="dialog" aria-label="View once messages give you more privacy" className="absolute right-6 bottom-14 z-10 w-[320px] rounded-2xl bg-popover p-5 text-left shadow-wa-menu">
            <p className="text-base font-medium">View once messages give you more privacy</p>
            <p className="mt-2 text-sm text-muted-foreground">When you send a photo, video or voice message, it disappears from the chat after it is opened.</p>
            <p className="mt-2 text-sm text-muted-foreground">For added privacy, the recipient can&apos;t share, forward, copy, save, or take a screenshot of it.</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setVoNux(false)
                  setVoNuxSeen(true)
                  if (active) update({ viewOnce: true })
                  setVoToast(active?.type === "video" ? "Video set to view once" : "Photo set to view once")
                }}
                className="h-9 cursor-pointer rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="flex shrink-0 items-center gap-4 border-t px-6 py-4 mt-4">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 overflow-x-auto p-1.5">
          {items.map((i) => (
            <div key={i.id} className="group/thumb relative shrink-0">
              <button
                type="button"
                aria-label="Select"
                onClick={() => setActiveId(i.id)}
                className={cn(
                  "block size-14 cursor-pointer overflow-hidden rounded-md border-2 transition-colors",
                  i.id === active?.id ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"
                )}
              >
                {i.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.src} alt="" className="size-full object-cover" />
                ) : (
                  <span className="flex size-full items-center justify-center bg-wa-highlight text-[10px] font-semibold uppercase">
                    {i.type === "video" ? "Video" : i.name?.split(".").pop()}
                  </span>
                )}
              </button>
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => {
                    const next = items.filter((x) => x.id !== i.id)
                    onItemsChange?.(next)
                    if (i.id === active?.id) setActiveId(next[0]?.id)
                  }}
                  className="absolute -top-1.5 -right-1.5 hidden size-5 cursor-pointer items-center justify-center rounded-full bg-wa-inverse text-wa-inverse-foreground group-hover/thumb:flex"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>
          ))}
          {onAdd && (
            <button
              type="button"
              aria-label="Add file"
              onClick={onAdd}
              className="flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-md text-wa-action ring-1 ring-wa-outline ring-inset hover:bg-wa-highlight"
            >
              <Plus className="size-6" />
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {recipient && <span className="hidden max-w-[160px] truncate text-sm text-muted-foreground sm:block">{recipient}</span>}
          {onSchedule && (
            <button type="button" aria-label="Schedule message" onClick={() => onSchedule(items)} className={toolCls}>
              <Clock className="!size-6" />
            </button>
          )}
          <button
            type="button"
            aria-label="Send"
            onClick={() => onSend?.(items)}
            className="relative flex size-[60px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95"
          >
            <SendGlyph className="size-7" />
            {items.length > 1 && (
              <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full border-2 border-wa-wash bg-background text-xs font-semibold text-foreground">
                {items.length}
              </span>
            )}
          </button>
        </div>
      </footer>
    </div>
  )
}

/** wds-ic-sticker-smiley */
function StickerGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8.5 10.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.82 19.98A6.97 6.97 0 0 1 12 22H9.27A7.27 7.27 0 0 1 2 14.73V9.27A7.27 7.27 0 0 1 9.27 2h5.46A7.27 7.27 0 0 1 22 9.27v2.54c0 1.94-.77 3.8-2.15 5.17l-3.03 3ZM14.72 4H9.28A5.27 5.27 0 0 0 4 9.27v5.46A5.27 5.27 0 0 0 9.27 20h2.06a.9.9 0 0 0 .68-.88l-.02-2.26v-.11a5.5 5.5 0 0 1-4.65-2.6.6.6 0 0 1 .03-.6c.12-.2.3-.3.53-.3h5.7a4.8 4.8 0 0 1 3.22-1.23l2.26.01c.5 0 .9-.4.9-.9V9.07H20A5.27 5.27 0 0 0 14.73 4Zm-.71 15.11c0 .15-.01.3-.04.44a4.96 4.96 0 0 0 1.44-.99l3.03-3c.46-.46.83-.99 1.09-1.56-.15.02-.3.03-.46.03h-2.26A2.8 2.8 0 0 0 14 16.84l.02 2.26Z"
      />
    </svg>
  )
}

/** wds-ic-view-once-filled */
function ViewOnceFilledGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-.94 6.25a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88Z"
      />
    </svg>
  )
}

/** View once off: the "1" in a ring dashed over its first quarter. */
function ViewOnceGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
      <path d="M12 3a9 9 0 1 1-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M3.3 9.6a9 9 0 0 1 1-2.2M5.6 5.6a9 9 0 0 1 2-1.4M9.6 3.3a9 9 0 0 1 .6-.15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        fill="currentColor"
        d="M11.06 8.25a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88Z"
      />
    </svg>
  )
}

/** ic-send-filled */
function SendGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M4.4 19.43a.99.99 0 0 1-.95-.1.93.93 0 0 1-.45-.83V14l8-2-8-2V5.5c0-.37.15-.65.45-.84a1 1 0 0 1 .95-.09l15.4 6.5c.42.19.63.5.63.93 0 .43-.21.74-.63.93l-15.4 6.5Z" />
    </svg>
  )
}

export { MediaComposer, ANNOTATION_CURSORS }
