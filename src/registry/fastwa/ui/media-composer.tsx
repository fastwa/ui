"use client"

import * as React from "react"
import { Crop, Pencil, Plus, SendHorizontal, Smile, Type, Undo2, X } from "lucide-react"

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
}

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
  recipient,
  ...props
}: React.ComponentProps<"div"> & {
  items: ComposerMedia[]
  onItemsChange?: (items: ComposerMedia[]) => void
  onAdd?: () => void
  onClose?: () => void
  onSend?: (items: ComposerMedia[]) => void
  /** Name shown in the send pill. */
  recipient?: React.ReactNode
}) {
  const [activeId, setActiveId] = React.useState(items[0]?.id)
  const active = items.find((i) => i.id === activeId) ?? items[0]
  const [tool, setTool] = React.useState<"draw" | "text" | null>(null)
  const [color, setColor] = React.useState(PALETTE[0])
  const annotations = active?.annotations ?? []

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
      <header className="flex h-16 shrink-0 items-center gap-2 px-4">
        <button type="button" aria-label="Close" onClick={onClose} className={toolCls}>
          <X className="!size-6" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-1">
          {active?.type === "image" && (
            <>
              <button type="button" aria-label="Emoji" className={toolCls}><Smile /></button>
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
                className={cn(toolCls, tool === "text" && "bg-wa-highlight text-wa-action-emphasized")}
              >
                <Type />
              </button>
              <button type="button" aria-label="Crop" className={toolCls}><Crop /></button>
              <button
                type="button"
                aria-label="Undo"
                disabled={annotations.length === 0}
                onClick={() => update({ annotations: annotations.slice(0, -1) })}
                className={cn(toolCls, "disabled:cursor-default disabled:opacity-40")}
              >
                <Undo2 />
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
            </>
          )}
        </div>
        <span className="size-10" />
      </header>

      <div className="flex min-h-0 flex-1 items-center justify-center px-10 py-4">
        {active?.type === "image" ? (
          <AnnotatedImage
            key={active.id}
            src={active.src}
            annotations={annotations}
            tool={tool}
            color={color}
            onChange={(next) => update({ annotations: next })}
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

      <div className="relative mx-auto flex w-full max-w-[640px] shrink-0 items-center gap-2 px-6">
        {voToast && (
          <span role="status" className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-foreground/85 px-3 py-1.5 text-sm whitespace-nowrap text-background">
            {voToast}
          </span>
        )}
        <input
          value={active?.caption ?? ""}
          onChange={(e) => update({ caption: e.target.value })}
          placeholder="Add a caption"
          className="h-11 min-w-0 flex-1 rounded-xl bg-background px-4 text-[15px] shadow-wa-bubble outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
        />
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
            className={cn(
              "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-dashed text-sm font-semibold transition-colors",
              active.viewOnce ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground text-muted-foreground hover:bg-wa-highlight"
            )}
          >
            1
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
                  "block size-14 cursor-pointer overflow-hidden rounded-md ring-offset-2 ring-offset-wa-wash transition-shadow",
                  i.id === active?.id ? "ring-2 ring-primary" : "opacity-80 hover:opacity-100"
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
              className="flex size-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-md text-xs text-muted-foreground ring-1 ring-input ring-inset hover:bg-wa-highlight"
            >
              <Plus className="size-5" />
              Add file
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {recipient && <span className="hidden max-w-[160px] truncate text-sm text-muted-foreground sm:block">{recipient}</span>}
          <button
            type="button"
            aria-label="Send"
            onClick={() => onSend?.(items)}
            className="relative flex size-[60px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95"
          >
            <SendHorizontal className="size-7" />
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

export { MediaComposer, ANNOTATION_CURSORS }
