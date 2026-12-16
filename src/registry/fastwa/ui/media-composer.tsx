"use client"

import * as React from "react"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcBlurOn } from "@/registry/fastwa/icons/ic-blur-on"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcChevronDown } from "@/registry/fastwa/icons/ic-chevron-down"
import { IcCircle } from "@/registry/fastwa/icons/ic-circle"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcCropRotate } from "@/registry/fastwa/icons/ic-crop-rotate"
import { IcCropSquare } from "@/registry/fastwa/icons/ic-crop-square"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
import { IcFormatAlignCenter } from "@/registry/fastwa/icons/ic-format-align-center"
import { IcFormatAlignLeft } from "@/registry/fastwa/icons/ic-format-align-left"
import { IcFormatAlignRight } from "@/registry/fastwa/icons/ic-format-align-right"
import { IcHdCheckFilled } from "@/registry/fastwa/icons/ic-hd-check-filled"
import { IcHdSettings } from "@/registry/fastwa/icons/ic-hd-settings"
import { IcMatchCase } from "@/registry/fastwa/icons/ic-match-case"
import { IcMood } from "@/registry/fastwa/icons/ic-mood"
import { IcNorthEast } from "@/registry/fastwa/icons/ic-north-east"
import { IcPenSize2 } from "@/registry/fastwa/icons/ic-pen-size-2"
import { IcPixelate } from "@/registry/fastwa/icons/ic-pixelate"
import { IcRedo } from "@/registry/fastwa/icons/ic-redo"
import { IcRotate90DegreesCcw } from "@/registry/fastwa/icons/ic-rotate-90-degrees-ccw"
import { IcRotate90DegreesCw } from "@/registry/fastwa/icons/ic-rotate-90-degrees-cw"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import { IcSticker } from "@/registry/fastwa/icons/ic-sticker"
import { IcUndo } from "@/registry/fastwa/icons/ic-undo"
import { IcViewOnce } from "@/registry/fastwa/icons/ic-view-once"
import { IcViewOnceFilled } from "@/registry/fastwa/icons/ic-view-once-filled"
import { IcWand } from "@/registry/fastwa/icons/ic-wand"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { EmojiPicker, useEmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import {
  exportMedia,
  FilterSwatch,
  hasEdits,
  layerId,
  MediaEditorCanvas,
  MEDIA_COLORS,
  MEDIA_FILTERS,
  MEDIA_FONTS,
  MEDIA_THICKNESSES,
  NO_EDITS,
  rotateEdits,
  sizeOf,
  STANDARD_SIZE,
  useImage,
  type MediaEditorMode,
  type MediaEdits,
  type MediaFilter,
  type MediaFont,
  type MediaLayer,
} from "@/registry/fastwa/ui/media-editor"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/fastwa/ui/popover"
import { Slider } from "@/registry/fastwa/ui/slider"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import {
  StickerPicker,
  useStickerPicker,
  type StickerPack,
} from "@/registry/fastwa/ui/sticker-picker"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/fastwa/ui/tooltip"

export type ComposerMedia = {
  id: string
  src: string
  type: "image" | "video" | "document"
  name?: string
  /** "2.4 MB" or "3 pages", under the file name. */
  detail?: string
  caption?: string
  /** Crop, filter, drawings… still editable until the media is sent. */
  edits?: MediaEdits
  /** Send as view once. */
  viewOnce?: boolean
  /** Send in HD (images). */
  hd?: boolean
  /** Set by `onSend` on edited photos: the final file, also behind `src`. */
  file?: Blob
}

const withTip = (label: string, trigger: React.ReactElement) => (
  <Tooltip>
    <TooltipTrigger asChild>{trigger}</TooltipTrigger>
    <TooltipContent side="bottom">{label}</TooltipContent>
  </Tooltip>
)

function ToolButton({
  className,
  label,
  active,
  ...props
}: React.ComponentProps<"button"> & { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "flex h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[20px] px-2 text-[15px] text-foreground outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-50 disabled:hover:bg-transparent aria-expanded:bg-wa-highlight aria-pressed:bg-wa-highlight [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

/** Colour chips, plus the system colour picker for any other colour. */
function ColorBar({
  value,
  onChange,
  none,
  label = "Color",
}: {
  value: string | null
  onChange: (color: string | null) => void
  none?: boolean
  label?: string
}) {
  const known = Object.values(MEDIA_COLORS).some((c) => c === value)
  const chip =
    "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring aria-checked:shadow-[inset_0_0_0_2px_var(--foreground)]"
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center">
      {none && (
        <button
          type="button"
          role="radio"
          aria-checked={value === null}
          aria-label="Transparent"
          onClick={() => onChange(null)}
          className={chip}
        >
          <IcBlock className="size-[22px]" />
        </button>
      )}
      {Object.entries(MEDIA_COLORS).map(([name, c]) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={value === c}
          aria-label={name[0].toUpperCase() + name.slice(1)}
          onClick={() => onChange(c)}
          className={chip}
        >
          <span
            className="size-5 rounded-full shadow-[inset_0_0_0_1px_rgba(134,150,160,.5)]"
            style={{ background: c }}
          />
        </button>
      ))}
      <label
        className={cn(
          chip,
          "relative has-focus-visible:outline-2 has-focus-visible:outline-ring"
        )}
        title="More colors"
      >
        <span
          className={cn(
            "size-5 rounded-full",
            !known &&
              value &&
              "ring-2 ring-foreground ring-offset-1 ring-offset-background"
          )}
          style={{
            background:
              !known && value
                ? value
                : "conic-gradient(red, yellow, lime, aqua, blue, magenta, red)",
          }}
        />
        <input
          type="color"
          aria-label="More colors"
          value={value ?? "#ffffff"}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </label>
    </div>
  )
}

function ThicknessBar({
  value,
  onChange,
}: {
  value: number
  onChange: (width: number) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Thickness"
      className="flex items-center ps-3"
    >
      {MEDIA_THICKNESSES.map((w) => (
        <button
          key={w}
          type="button"
          role="radio"
          aria-checked={value === w}
          aria-label={`${w} pixels`}
          onClick={() => onChange(w)}
          className="group flex h-9 cursor-pointer items-center justify-center rounded-full px-[5px] outline-none focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span
            className="rounded-full bg-foreground/30 transition-colors group-hover:bg-foreground/50 group-aria-checked:bg-foreground"
            style={{ width: w, height: w }}
          />
        </button>
      ))}
    </div>
  )
}

/** Opens a colour (and width) bar above its button. */
function ColorButton({
  label,
  value,
  ring = false,
  children,
}: {
  label: string
  value: string | null
  ring?: boolean
  children: React.ReactNode
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <ToolButton label={label}>
          {value === null ? (
            <IcBlock className="size-[22px]" />
          ) : (
            <span
              className="size-5 rounded-full shadow-[0_0_0_1px_rgba(134,150,160,.5)]"
              style={
                ring ? { border: `4px solid ${value}` } : { background: value }
              }
            />
          )}
          <IcChevronDown className="size-4" />
        </ToolButton>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        className="flex w-auto flex-wrap items-center p-2"
      >
        {children}
      </PopoverContent>
    </Popover>
  )
}

const ALIGN = {
  left: IcFormatAlignLeft,
  center: IcFormatAlignCenter,
  right: IcFormatAlignRight,
} as const
type TextStyle = {
  color: string
  font: MediaFont
  align: keyof typeof ALIGN
  background: boolean
}

/** Undo stack per photo. Dragging previews without adding a step. */
type History = { past: MediaEdits[]; future: MediaEdits[]; base?: MediaEdits }
const EMPTY: History = { past: [], future: [] }

type PickerName = "emoji" | "sticker" | "caption"

/**
 * Active photo, tool, selection, undo history and dialogs of a MediaComposer.
 * The photos and their edits stay in your `items`.
 */
function useMediaComposer({
  items,
  stickerPacks = [],
}: {
  items: ComposerMedia[]
  stickerPacks?: StickerPack[]
}) {
  const [activeId, setActiveId] = React.useState(items[0]?.id)
  const active = items.find((i) => i.id === activeId) ?? items[0]
  const { image, failed } = useImage(
    active?.type === "image" ? active.src : undefined
  )

  const [history, setHistory] = React.useState<Record<string, History>>({})
  const [mode, setMode] = React.useState<MediaEditorMode>(null)
  const [hovered, setHovered] = React.useState<MediaFilter | null>(null)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [paint, setPaint] = React.useState<{ color: string; width: number }>({
    color: MEDIA_COLORS.blue,
    width: MEDIA_THICKNESSES[0],
  })
  const [textStyle, setTextStyle] = React.useState<TextStyle>({
    color: MEDIA_COLORS.black,
    font: "sans",
    align: "center",
    background: true,
  })
  const [scale, setScale] = React.useState(0)

  const [discarding, setDiscarding] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<string | null>(null)
  const [dropping, setDropping] = React.useState(false)
  const [voNux, setVoNux] = React.useState(false)
  const [voNuxSeen, setVoNuxSeen] = React.useState(false)

  const [openPicker, setOpen] = React.useState<PickerName | null>(null)
  const emoji = useEmojiPicker({
    enabled: openPicker === "emoji" || openPicker === "caption",
  })
  const stickers = useStickerPicker({ packs: stickerPacks })
  const setOpenPicker = (name: PickerName | null) => {
    if (name) emoji.reset()
    setOpen(name)
  }

  React.useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 2500)
    return () => clearTimeout(t)
  }, [notice])

  return {
    activeId,
    setActiveId,
    image,
    failed,
    history,
    setHistory,
    mode,
    setMode,
    hovered,
    setHovered,
    selectedId,
    setSelectedId,
    editingId,
    setEditingId,
    paint,
    setPaint,
    textStyle,
    setTextStyle,
    scale,
    setScale,
    discarding,
    setDiscarding,
    busy,
    setBusy,
    problem,
    setProblem,
    notice,
    setNotice,
    dropping,
    setDropping,
    voNux,
    setVoNux,
    voNuxSeen,
    setVoNuxSeen,
    openPicker,
    setOpenPicker,
    emoji,
    stickers,
  }
}

/**
 * Send media screen that replaces the conversation after
 * picking files: undo / redo, crop and rotate, filters, paint, text, shapes,
 * blur, emoji, stickers and quality on top, the photo, then the options of the
 * active tool or the caption, and the filmstrip with the send button.
 */
function MediaComposer({
  className,
  state,
  items,
  onItemsChange,
  onClose,
  onSend,
  onSchedule,
  accept = "image/*,video/*",
  maxItems = 30,
  stickerPacks,
  recipient,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** From `useMediaComposer({ items, stickerPacks })`. */
  state: ReturnType<typeof useMediaComposer>
  items: ComposerMedia[]
  onItemsChange: (items: ComposerMedia[]) => void
  /** Called after the person confirms discarding the selection. */
  onClose: () => void
  /** Edited photos arrive already rendered, as `file` and in `src`. */
  onSend: (items: ComposerMedia[]) => void
  /** Clock next to the send button (schedule message). */
  onSchedule?: (items: ComposerMedia[]) => void
  /** Types taken by "Add file", drop and paste. */
  accept?: string
  maxItems?: number
  /** Packs of the Sticker tool. The tool is hidden without them. */
  stickerPacks?: StickerPack[]
  /** Name shown next to the send button. */
  recipient?: React.ReactNode
}) {
  const {
    activeId,
    setActiveId,
    image,
    failed,
    history,
    setHistory,
    mode,
    setMode,
    hovered,
    setHovered,
    selectedId,
    setSelectedId,
    editingId,
    setEditingId,
    paint,
    setPaint,
    textStyle,
    setTextStyle,
    scale,
    setScale,
    discarding,
    setDiscarding,
    busy,
    setBusy,
    problem,
    setProblem,
    notice,
    setNotice,
    dropping,
    setDropping,
    voNux,
    setVoNux,
    voNuxSeen,
    setVoNuxSeen,
    openPicker,
    setOpenPicker,
    emoji,
    stickers,
  } = state
  const active = items.find((i) => i.id === activeId) ?? items[0]
  const photo = active?.type === "image" ? active : undefined
  const edits = photo?.edits ?? NO_EDITS

  const past = (photo && history[photo.id]) || EMPTY
  const root = React.useRef<HTMLDivElement>(null)
  const files = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => root.current?.focus({ preventScroll: true }), [])

  const update = (patch: Partial<ComposerMedia>) =>
    active &&
    onItemsChange(
      items.map((i) => (i.id === active.id ? { ...i, ...patch } : i))
    )

  const change = (next: MediaEdits, final = true) => {
    if (!photo) return
    // The step starts at the last recorded state, not at the previous drag frame.
    const base = past.base ?? edits
    setHistory((h) => ({
      ...h,
      [photo.id]: final
        ? { past: [...past.past, base], future: [] }
        : { ...past, base },
    }))
    update({ edits: next })
  }
  const undo = () => {
    const last = past.past.at(-1)
    if (!photo || !last) return
    setHistory((h) => ({
      ...h,
      [photo.id]: {
        past: past.past.slice(0, -1),
        future: [edits, ...past.future],
      },
    }))
    update({ edits: last })
    setEditingId(null)
  }
  const redo = () => {
    const [next, ...future] = past.future
    if (!photo || !next) return
    setHistory((h) => ({
      ...h,
      [photo.id]: { past: [...past.past, edits], future },
    }))
    update({ edits: next })
    setEditingId(null)
  }

  /** Closes a text being typed: one undo step, and nothing left when it is empty. */
  const endText = (id: string | null = editingId) => {
    setEditingId(null)
    const layer = edits.layers.find((l) => l.id === id)
    if (layer?.type !== "text") return
    if (!layer.text.trim()) {
      const next = { ...edits, layers: edits.layers.filter((l) => l.id !== id) }
      setSelectedId(null)
      // A text that never had content leaves no trace in the history.
      const isNew = !(past.base ?? edits).layers.some((l) => l.id === id)
      if (isNew && photo) {
        setHistory((h) => ({
          ...h,
          [photo.id]: { past: past.past, future: past.future },
        }))
        update({ edits: next })
      } else change(next)
    } else if (past.base) change(edits)
  }
  const finish = () => {
    if (editingId) endText()
    setMode(null)
    setHovered(null)
    setSelectedId(null)
  }
  const enter = (next: MediaEditorMode) => {
    const same = mode === next
    finish()
    setMode(same ? null : next)
  }
  const show = (id: string) => {
    finish()
    setActiveId(id)
  }

  const frame =
    image && scale
      ? (edits.crop ?? { x: 0, y: 0, ...sizeOf(image, edits.rotation) })
      : null
  /** New layers start in the middle of what is visible, at a size in screen pixels. */
  const add = (
    make: (at: {
      x: number
      y: number
      px: (n: number) => number
    }) => MediaLayer,
    final = true
  ) => {
    if (!frame) return
    const layer = make({
      x: frame.x + frame.w / 2,
      y: frame.y + frame.h / 2,
      px: (n) => n / scale,
    })
    finish()
    change(
      {
        ...edits,
        layers: [
          ...edits.layers.filter(
            (l) => l.id !== editingId || (l.type === "text" && l.text.trim())
          ),
          layer,
        ],
      },
      final
    )
    setSelectedId(layer.id)
    return layer.id
  }
  const fit = (w: number, h: number) =>
    frame
      ? { w: Math.min(w / scale, frame.w), h: Math.min(h / scale, frame.h) }
      : { w, h }

  const selected = mode
    ? undefined
    : edits.layers.find((l) => l.id === (editingId ?? selectedId))
  const patch = (next: Partial<MediaLayer>, final = true) =>
    selected &&
    change(
      {
        ...edits,
        layers: edits.layers.map((l) =>
          l.id === selected.id ? ({ ...l, ...next } as MediaLayer) : l
        ),
      },
      final && !editingId
    )
  const remove = () => {
    if (!selected) return
    setEditingId(null)
    setSelectedId(null)
    change({
      ...edits,
      layers: edits.layers.filter((l) => l.id !== selected.id),
    })
  }
  const style = (next: Partial<TextStyle>) => {
    setTextStyle((s) => ({ ...s, ...next }))
    patch(next as Partial<MediaLayer>)
  }

  const addFiles = (list: File[]) => {
    const wanted = accept.split(",").map((a) => a.trim())
    const ok = list.filter((f) =>
      wanted.some(
        (a) =>
          a === "*" ||
          a === f.type ||
          (a.endsWith("/*") && f.type.startsWith(a.slice(0, -1))) ||
          (a.startsWith(".") && f.name.toLowerCase().endsWith(a.toLowerCase()))
      )
    )
    const room = Math.max(0, maxItems - items.length)
    if (ok.length < list.length)
      setNotice("Some files aren't supported and weren't added.")
    else if (ok.length > room)
      setNotice(`You can only send ${maxItems} files at once.`)
    const added = ok.slice(0, room).map((f): ComposerMedia => ({
      id: crypto.randomUUID(),
      src: URL.createObjectURL(f),
      name: f.name,
      type: f.type.startsWith("image/")
        ? "image"
        : f.type.startsWith("video/")
          ? "video"
          : "document",
    }))
    if (!added.length) return
    // View once only applies to a single photo or video.
    onItemsChange(
      [...items, ...added].map((i) =>
        i.viewOnce ? { ...i, viewOnce: false } : i
      )
    )
    finish()
    setActiveId(added[0].id)
  }

  const deliver = async (to: (items: ComposerMedia[]) => void) => {
    if (busy) return
    setBusy(true)
    setProblem(null)
    try {
      to(
        await Promise.all(
          items.map(async (i) => {
            // Empty texts are never sent.
            const e = i.edits && {
              ...i.edits,
              layers: i.edits.layers.filter(
                (l) => l.type !== "text" || l.text.trim()
              ),
            }
            if (i.type !== "image" || !hasEdits(e)) return i
            const file = await exportMedia(i.src, e, {
              maxSize: i.hd ? 4096 : STANDARD_SIZE,
            })
            return {
              ...i,
              file,
              src: URL.createObjectURL(file),
              edits: undefined,
            }
          })
        )
      )
    } catch {
      setProblem(
        "Couldn't apply your edits to this photo. Undo them to send the original."
      )
    } finally {
      setBusy(false)
    }
  }

  const png = () =>
    exportMedia(photo!.src, edits, { maxSize: 4096, type: "image/png" })
  const copy = async () => {
    try {
      // Safari needs the promise itself, inside the click.
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": png() }),
      ])
      setNotice("Photo copied")
    } catch {
      setNotice("Couldn't copy the photo.")
    }
  }
  const download = async () => {
    try {
      const url = URL.createObjectURL(await png())
      const a = document.createElement("a")
      a.href = url
      a.download = `${photo?.name?.replace(/\.[^.]+$/, "") || "whatsapp_web_media"}.png`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      setNotice("Couldn't download the photo.")
    }
  }

  const step = (by: 1 | -1) => {
    const next = items[items.findIndex((i) => i.id === active?.id) + by]
    if (next) show(next.id)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const el = e.target as HTMLElement
    // Popovers and dialogs are portalled but still bubble through React.
    if (e.defaultPrevented || !root.current?.contains(el)) return
    const typing = el.matches(
      "input:not([type=color]), textarea, [contenteditable=true]"
    )
    const mod = e.metaKey || e.ctrlKey
    const key = e.key.toLowerCase()
    if (!typing && mod && (key === "y" || (key === "z" && e.shiftKey))) redo()
    else if (!typing && mod && key === "z") undo()
    else if (e.key === "Escape") {
      if (mode || selected) finish()
      else setDiscarding(true)
    } else if (
      !typing &&
      (e.key === "Backspace" || e.key === "Delete") &&
      selected
    )
      remove()
    else if (
      !typing &&
      !mode &&
      e.key.startsWith("Arrow") &&
      selected &&
      selected.type !== "paint" &&
      selected.type !== "line"
    ) {
      const n = (e.shiftKey ? 10 : 1) / scale
      const [dx, dy] = {
        ArrowLeft: [-n, 0],
        ArrowRight: [n, 0],
        ArrowUp: [0, -n],
        ArrowDown: [0, n],
      }[e.key]!
      patch({ x: selected.x + dx, y: selected.y + dy } as Partial<MediaLayer>)
    } else if (
      !typing &&
      !mode &&
      !selected &&
      (e.key === "ArrowLeft" || e.key === "ArrowRight") &&
      !el.closest("[role=radiogroup], [role=slider]")
    )
      step(e.key === "ArrowLeft" ? -1 : 1)
    else return
    e.preventDefault()
  }

  const setViewOnce = (on: boolean) => {
    update({ viewOnce: on })
    if (on)
      setNotice(
        active?.type === "video"
          ? "Video set to view once"
          : "Photo set to view once"
      )
  }
  const working = !!mode || !!selected
  const hdReady =
    !!image && Math.max(image.naturalWidth, image.naturalHeight) > STANDARD_SIZE

  const addShape = (shape: "rectangle" | "circle" | "line" | "arrow") =>
    add(({ x, y, px }) =>
      shape === "rectangle" || shape === "circle"
        ? {
            id: layerId(),
            type: "shape",
            shape,
            x,
            y,
            ...fit(100, 100),
            rotation: 0,
            fill: null,
            stroke: MEDIA_COLORS.red,
            width: px(10),
          }
        : {
            id: layerId(),
            type: "line",
            arrow: shape === "arrow",
            from: [x - px(50), y + px(50)],
            to: [x + px(50), y - px(50)],
            stroke: MEDIA_COLORS.red,
            width: px(10),
          }
    )
  const addText = () => {
    if (editingId) return endText()
    const id = add(
      ({ x, y, px }) => ({
        id: layerId(),
        type: "text",
        x,
        y,
        rotation: 0,
        size: px(28),
        text: "",
        ...textStyle,
      }),
      false
    )
    if (id) setEditingId(id)
  }

  return (
    <div
      ref={root}
      tabIndex={-1}
      data-slot="media-composer"
      className={cn(
        "relative flex h-full min-h-0 flex-col bg-background text-foreground outline-none duration-200 animate-in fade-in-0 slide-in-from-bottom-4 motion-reduce:animate-none",
        className
      )}
      onKeyDown={onKeyDown}
      onPaste={(e) => {
        const pasted = Array.from(e.clipboardData.files)
        if (!pasted.length) return
        e.preventDefault()
        addFiles(pasted)
      }}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return
        e.preventDefault()
        e.stopPropagation()
        setDropping(true)
      }}
      onDragLeave={(e) =>
        !e.currentTarget.contains(e.relatedTarget as Node | null) &&
        setDropping(false)
      }
      onDrop={(e) => {
        if (!e.dataTransfer.files.length) return
        e.preventDefault()
        e.stopPropagation()
        setDropping(false)
        addFiles(Array.from(e.dataTransfer.files))
      }}
      {...props}
    >
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-y-1 px-4 py-2">
        <div className="me-auto flex shrink-0">
          {withTip(
            "Close",
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Close"
              onClick={() => setDiscarding(true)}
            >
              <IcClose />
            </Button>
          )}
          {photo && (
            <>
              {withTip(
                "Undo",
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Undo"
                  aria-keyshortcuts="Meta+Z Control+Z"
                  disabled={!past.past.length}
                  onClick={undo}
                >
                  <IcUndo />
                </Button>
              )}
              {withTip(
                "Redo",
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Redo"
                  aria-keyshortcuts="Meta+Shift+Z Control+Y"
                  disabled={!past.future.length}
                  onClick={redo}
                >
                  <IcRedo />
                </Button>
              )}
            </>
          )}
        </div>

        {photo && image ? (
          <div
            role="toolbar"
            aria-label="Edit photo"
            className="mx-auto flex flex-wrap items-center justify-center"
          >
            {withTip(
              "Crop and rotate",
              <ToolButton
                label="Crop and rotate"
                active={mode === "crop"}
                onClick={() => enter("crop")}
              >
                <IcCropRotate />
              </ToolButton>
            )}
            {withTip(
              "Filter",
              <ToolButton
                label="Filter"
                active={mode === "filter"}
                onClick={() => enter("filter")}
              >
                <IcWand />
              </ToolButton>
            )}
            {withTip(
              "Paint",
              <ToolButton
                label="Paint"
                active={mode === "paint"}
                onClick={() => enter("paint")}
              >
                <IcEdit />
              </ToolButton>
            )}
            {withTip(
              "Text",
              <ToolButton
                label="Text"
                active={selected?.type === "text"}
                onClick={addText}
              >
                <IcMatchCase />
              </ToolButton>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ToolButton
                  label="Shapes"
                  title="Shapes"
                  active={
                    selected?.type === "shape" || selected?.type === "line"
                  }
                >
                  <IcCropSquare />
                </ToolButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                className="flex min-w-0"
                onCloseAutoFocus={(e) => e.preventDefault()}
              >
                {(
                  [
                    ["rectangle", "Rectangle", IcCropSquare],
                    ["circle", "Circle", IcCircle],
                    ["line", "Line", IcPenSize2],
                    ["arrow", "Arrow", IcNorthEast],
                  ] as const
                ).map(([shape, label, Icon]) => (
                  <DropdownMenuItem
                    key={shape}
                    aria-label={label}
                    title={label}
                    onSelect={() => addShape(shape)}
                    className="size-16 justify-center p-1"
                  >
                    <Icon className="size-12" />
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {withTip(
              "Blur",
              <ToolButton
                label="Blur"
                active={selected?.type === "blur"}
                onClick={() =>
                  add(({ x, y }) => ({
                    id: layerId(),
                    type: "blur",
                    mode: "pixelate",
                    radius: 50,
                    x,
                    y,
                    ...fit(200, 100),
                    rotation: 0,
                  }))
                }
              >
                <IcBlurOn />
              </ToolButton>
            )}
            <PickerButton
              label="Emoji"
              open={openPicker === "emoji"}
              onOpenChange={(o) => setOpenPicker(o ? "emoji" : null)}
              icon={<IcMood />}
              active={selected?.type === "emoji"}
            >
              {(close) => (
                <EmojiPicker
                  state={emoji}
                  className="h-[360px] w-[340px]"
                  onSelect={(emoji) => {
                    add(({ x, y }) => ({
                      id: layerId(),
                      type: "emoji",
                      emoji,
                      x,
                      y,
                      w: 100 / scale,
                      h: 100 / scale,
                      rotation: 0,
                    }))
                    close()
                  }}
                />
              )}
            </PickerButton>
            {stickerPacks && (
              <PickerButton
                label="Sticker"
                open={openPicker === "sticker"}
                onOpenChange={(o) => setOpenPicker(o ? "sticker" : null)}
                icon={<IcSticker />}
                active={selected?.type === "image"}
              >
                {(close) => (
                  <StickerPicker
                    state={stickers}
                    packs={stickerPacks}
                    className="h-[360px] w-[340px]"
                    onSelect={(s) => {
                      add(({ x, y }) => ({
                        id: layerId(),
                        type: "image",
                        src: s.src,
                        x,
                        y,
                        w: 120 / scale,
                        h: 120 / scale,
                        rotation: 0,
                      }))
                      close()
                    }}
                  />
                )}
              </PickerButton>
            )}
            {hdReady ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <ToolButton label="Photo quality" title="Photo quality">
                    {photo.hd ? <IcHdCheckFilled /> : <IcHdSettings />}
                  </ToolButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[280px]">
                  {(
                    [
                      [
                        false,
                        "Standard quality",
                        "Faster to send, smaller file size",
                      ],
                      [
                        true,
                        "HD quality",
                        "Slower to send, can be 6 times larger",
                      ],
                    ] as const
                  ).map(([hd, title, hint]) => (
                    <DropdownMenuItem
                      key={title}
                      onSelect={() => {
                        if (hd === !!photo.hd) return
                        update({ hd })
                        setNotice(
                          hd
                            ? "Photo set to HD quality"
                            : "Photo set to standard quality"
                        )
                      }}
                      className="h-auto py-3"
                    >
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-base leading-6">{title}</span>
                        <span className="text-muted-foreground">{hint}</span>
                      </span>
                      {hd === !!photo.hd && (
                        <IcCheck className="!text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                  <p className="border-t px-3 pt-3 pb-2 text-sm text-muted-foreground">
                    Choose the quality for sending photos and videos.
                  </p>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              withTip(
                "This media is not HD resolution.",
                <ToolButton
                  label="Photo quality"
                  aria-disabled
                  onClick={() => setNotice("This media isn't HD resolution.")}
                >
                  <IcHdSettings className="opacity-45" />
                </ToolButton>
              )
            )}
          </div>
        ) : (
          active && (
            <div className="flex min-w-0 flex-1 flex-col items-center px-4 text-center">
              <span className="max-w-full truncate text-sm">{active.name}</span>
              {active.detail && (
                <span className="text-xs text-muted-foreground">
                  {active.detail}
                </span>
              )}
            </div>
          )
        )}

        <div className="ms-auto flex min-w-[50px] shrink-0 justify-end">
          {working && (
            <ToolButton
              label="Done"
              onClick={finish}
              className="px-3 font-medium text-wa-action-emphasized"
            >
              Done
            </ToolButton>
          )}
          {photo && image && (
            <>
              {withTip(
                "Copy",
                <ToolButton label="Copy" onClick={copy}>
                  <IcContentCopy />
                </ToolButton>
              )}
              {withTip(
                "Download",
                <ToolButton label="Download" onClick={download}>
                  <IcDownload />
                </ToolButton>
              )}
            </>
          )}
        </div>
      </header>

      {mode === "filter" && image && (
        <div
          role="radiogroup"
          aria-label="Filter"
          className="flex min-h-14 shrink-0 justify-center overflow-x-auto py-2"
          onMouseLeave={() => setHovered(null)}
        >
          {(Object.keys(MEDIA_FILTERS) as MediaFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={edits.filter === f}
              onMouseEnter={() => setHovered(f)}
              onFocus={() => setHovered(f)}
              onBlur={() => setHovered(null)}
              onClick={() =>
                edits.filter !== f && change({ ...edits, filter: f })
              }
              className="group flex w-[60px] shrink-0 cursor-pointer flex-col items-center gap-1 text-[13px] leading-[14px] outline-none aria-checked:text-primary"
            >
              <span className="relative size-12 overflow-hidden rounded-[4px] transition-transform duration-200 group-hover:scale-105 group-focus-visible:outline-2 group-focus-visible:outline-offset-1 group-focus-visible:outline-ring">
                <FilterSwatch
                  image={image}
                  rotation={edits.rotation}
                  filter={f}
                />
                {edits.filter === f && (
                  <span className="absolute inset-0 flex items-center justify-center bg-primary/75 text-white">
                    <IcCheck />
                  </span>
                )}
              </span>
              {MEDIA_FILTERS[f]}
            </button>
          ))}
        </div>
      )}

      <div
        className={cn(
          "relative flex min-h-0 flex-1 items-stretch justify-center",
          mode === "crop" ? "m-1.5 p-3" : "m-4"
        )}
      >
        {photo ? (
          image ? (
            <MediaEditorCanvas
              key={photo.id}
              image={image}
              edits={edits}
              onEditsChange={change}
              mode={mode}
              previewFilter={mode === "filter" ? hovered : null}
              paint={paint}
              selectedId={selectedId}
              onSelect={(id) => {
                if (editingId && id !== editingId) endText()
                setSelectedId(id)
              }}
              editingId={editingId}
              onEditingChange={(id) => (id ? setEditingId(id) : endText())}
              scale={scale}
              onScaleChange={setScale}
            />
          ) : (
            <div className="flex min-w-0 flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
              {failed ? (
                <>
                  {/* Photos from other sites without CORS can be shown and sent, but not edited. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt=""
                    className="min-h-0 max-w-full object-contain"
                  />
                  This photo can&apos;t be edited.
                </>
              ) : (
                <Spinner size={40} />
              )}
            </div>
          )
        ) : active?.type === "video" ? (
          <video
            key={active.id}
            src={active.src}
            controls
            className="m-auto max-h-full max-w-full"
          />
        ) : active ? (
          <div className="m-auto flex flex-col items-center rounded-[10px] bg-wa-elevated-emphasized px-[min(100px,8vw)] py-[50px] text-center">
            <span className="mb-5 flex h-24 w-[72px] items-end justify-center rounded-md bg-wa-avatar-gray-foreground pb-2 text-xs font-bold text-white uppercase">
              {active.name?.split(".").pop()}
            </span>
            <span className="my-2.5 text-2xl">No preview available</span>
            {active.detail && (
              <span className="text-sm text-muted-foreground">
                {active.detail}
              </span>
            )}
          </div>
        ) : null}
        {notice && (
          <span
            role="status"
            className="pointer-events-none absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-wa-inverse px-4 py-2 text-sm whitespace-nowrap text-wa-inverse-foreground shadow-wa-toast"
          >
            {notice}
          </span>
        )}
      </div>

      {problem && (
        <p
          role="alert"
          className="mx-auto mb-2 rounded-lg bg-wa-negative-deemphasized px-4 py-2 text-sm text-wa-negative-emphasized"
        >
          {problem}
        </p>
      )}

      {mode !== "filter" && (
        <div className="relative flex min-h-14 shrink-0 items-center justify-center px-4 py-2">
          {mode === "crop" && image ? (
            <>
              <ToolButton
                label="Rotate left"
                title="Rotate left"
                onClick={() => change(rotateEdits(edits, image, -1))}
              >
                <IcRotate90DegreesCcw />
              </ToolButton>
              <ToolButton
                label="Rotate right"
                title="Rotate right"
                onClick={() => change(rotateEdits(edits, image, 1))}
              >
                <IcRotate90DegreesCw />
              </ToolButton>
              <ToolButton
                label="Reset"
                disabled={!edits.rotation && !edits.crop}
                onClick={() => {
                  let next: MediaEdits = { ...edits, crop: null }
                  while (next.rotation) next = rotateEdits(next, image, 1)
                  change(next)
                }}
                className="px-3"
              >
                Reset
              </ToolButton>
            </>
          ) : mode === "paint" ? (
            <div className="flex flex-wrap items-center justify-center">
              <ColorBar
                value={paint.color}
                onChange={(color) =>
                  color && setPaint((p) => ({ ...p, color }))
                }
              />
              <ThicknessBar
                value={paint.width}
                onChange={(width) => setPaint((p) => ({ ...p, width }))}
              />
            </div>
          ) : selected && selected.type !== "paint" ? (
            <div className="flex flex-wrap items-center justify-center gap-1">
              {selected.type === "text" && (
                <>
                  <ColorBar
                    value={selected.color}
                    onChange={(color) => color && style({ color })}
                  />
                  <Popover>
                    <PopoverTrigger asChild>
                      <ToolButton
                        label={`Font: ${MEDIA_FONTS[selected.font].label}`}
                        className="ms-2"
                      >
                        <span
                          className="flex size-5 items-center justify-center rounded-full bg-muted-foreground text-[13px] text-background"
                          style={{
                            fontFamily: MEDIA_FONTS[selected.font].family,
                          }}
                        >
                          A
                        </span>
                        <IcChevronDown className="size-4" />
                      </ToolButton>
                    </PopoverTrigger>
                    <PopoverContent
                      side="top"
                      className="w-auto min-w-[180px] p-1"
                    >
                      {(Object.keys(MEDIA_FONTS) as MediaFont[]).map((f) => (
                        <button
                          key={f}
                          type="button"
                          aria-pressed={selected.font === f}
                          onClick={() => style({ font: f })}
                          className="flex h-10 w-full cursor-pointer items-center justify-between gap-6 rounded-xl px-3 text-start text-[15px] outline-none hover:bg-wa-highlight focus-visible:bg-wa-highlight"
                          style={{
                            fontFamily: MEDIA_FONTS[f].family,
                            fontWeight: MEDIA_FONTS[f].weight,
                          }}
                        >
                          {MEDIA_FONTS[f].label}
                          {selected.font === f && (
                            <IcCheck className="size-5 text-primary" />
                          )}
                        </button>
                      ))}
                      <div className="mt-1 flex justify-center gap-1 border-t pt-1">
                        {(Object.keys(ALIGN) as (keyof typeof ALIGN)[]).map(
                          (a) => {
                            const Icon = ALIGN[a]
                            return (
                              <ToolButton
                                key={a}
                                label={`Align ${a}`}
                                active={selected.align === a}
                                onClick={() => style({ align: a })}
                                className="opacity-60 aria-pressed:opacity-100"
                              >
                                <Icon />
                              </ToolButton>
                            )
                          }
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                  <ToolButton
                    label="Background"
                    active={selected.background}
                    onClick={() => style({ background: !selected.background })}
                    className="aria-pressed:bg-transparent"
                  >
                    <span
                      className={cn(
                        "relative size-5 rounded-full border-2 border-muted-foreground",
                        selected.background && "bg-muted-foreground"
                      )}
                    >
                      {selected.background && (
                        <IcCheck className="absolute inset-0 size-4 text-background" />
                      )}
                    </span>
                    Background
                  </ToolButton>
                </>
              )}
              {selected.type === "shape" && (
                <>
                  <ColorButton label="Fill color" value={selected.fill}>
                    <ColorBar
                      none
                      label="Fill color"
                      value={selected.fill}
                      onChange={(fill) =>
                        patch({ fill } as Partial<MediaLayer>)
                      }
                    />
                  </ColorButton>
                  <ColorButton
                    label="Outline color"
                    ring
                    value={selected.stroke}
                  >
                    <ColorBar
                      none
                      label="Outline color"
                      value={selected.stroke}
                      onChange={(stroke) =>
                        patch({ stroke } as Partial<MediaLayer>)
                      }
                    />
                    <ThicknessBar
                      value={Math.round(selected.width * scale)}
                      onChange={(w) => patch({ width: w / scale })}
                    />
                  </ColorButton>
                </>
              )}
              {selected.type === "line" && (
                <>
                  <ColorBar
                    label="Line color"
                    value={selected.stroke}
                    onChange={(stroke) => stroke && patch({ stroke })}
                  />
                  <ThicknessBar
                    value={Math.round(selected.width * scale)}
                    onChange={(w) => patch({ width: w / scale })}
                  />
                </>
              )}
              {selected.type === "blur" && (
                <>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <ToolButton label="Blur mode" title="Blur mode">
                        {selected.mode === "pixelate" ? (
                          <IcPixelate />
                        ) : (
                          <IcBlurOn />
                        )}
                        <IcChevronDown className="size-4" />
                      </ToolButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="top">
                      {(
                        [
                          ["pixelate", "Pixelate", IcPixelate],
                          ["smooth", "Smooth", IcBlurOn],
                        ] as const
                      ).map(([m, label, Icon]) => (
                        <DropdownMenuItem
                          key={m}
                          onSelect={() => patch({ mode: m })}
                        >
                          <Icon /> {label}{" "}
                          {selected.mode === m && (
                            <IcCheck className="ms-auto !text-primary" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <div className="flex items-center gap-3 px-5">
                    <Slider
                      aria-label="Blur strength"
                      className="w-40"
                      min={10}
                      max={100}
                      value={[selected.radius]}
                      onValueChange={([radius]) => patch({ radius }, false)}
                      onValueCommit={([radius]) => patch({ radius })}
                    />
                    <output className="w-7 text-sm tabular-nums">
                      {selected.radius}
                    </output>
                  </div>
                </>
              )}
              <ToolButton label="Delete" title="Delete" onClick={remove}>
                <IcDelete />
              </ToolButton>
            </div>
          ) : (
            active && (
              <div className="relative flex w-full max-w-[650px] items-center gap-2">
                <div className="flex min-h-10 min-w-0 flex-1 items-center rounded-lg bg-wa-elevated-emphasized ps-4 pe-2 focus-within:outline-2 focus-within:outline-ring">
                  <input
                    value={active.caption ?? ""}
                    onChange={(e) => update({ caption: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" || e.nativeEvent.isComposing) return
                      e.preventDefault()
                      deliver(onSend)
                    }}
                    placeholder="Add a caption"
                    aria-label="Add a caption"
                    className="h-10 min-w-0 flex-1 bg-transparent text-[17px] caret-primary outline-none placeholder:text-muted-foreground"
                  />
                  {active.caption && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Clear caption"
                      onClick={() => update({ caption: "" })}
                      className="text-muted-foreground"
                    >
                      <IcClose />
                    </Button>
                  )}
                  <PickerButton
                    label="Open emojis panel, media caption"
                    open={openPicker === "caption"}
                    onOpenChange={(o) => setOpenPicker(o ? "caption" : null)}
                    icon={<IcMood />}
                    side="top"
                    className="h-8 min-w-8 p-0 text-muted-foreground"
                  >
                    {() => (
                      <EmojiPicker
                        state={emoji}
                        className="h-[360px] w-[340px]"
                        onSelect={(emoji) =>
                          update({ caption: `${active.caption ?? ""}${emoji}` })
                        }
                      />
                    )}
                  </PickerButton>
                </div>
                {items.length === 1 && active.type !== "document" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={
                      active.viewOnce
                        ? "Turn off view once"
                        : "Turn on view once"
                    }
                    aria-pressed={!!active.viewOnce}
                    onClick={() =>
                      voNuxSeen ? setViewOnce(!active.viewOnce) : setVoNux(true)
                    }
                  >
                    {active.viewOnce ? (
                      <IcViewOnceFilled className="text-primary" />
                    ) : (
                      <IcViewOnce />
                    )}
                  </Button>
                )}
              </div>
            )
          )}
        </div>
      )}

      <footer className="flex min-h-[82px] shrink-0 items-center justify-between border-t px-4 py-2">
        <div className="flex min-w-0 flex-1 items-center justify-center px-4">
          <div
            role="listbox"
            aria-label="Selected media"
            aria-orientation="horizontal"
            className="flex min-w-0 overflow-x-auto"
          >
            {items.map((item, n) => (
              <Thumb
                key={item.id}
                item={item}
                label={`Open ${item.type === "image" ? "photo" : item.type}, ${item.name ? `${item.name}, ` : ""}item ${n + 1} of ${items.length}`}
                selected={item.id === active?.id}
                onSelect={() => show(item.id)}
                onRemove={() => {
                  if (items.length === 1) return setDiscarding(true)
                  finish()
                  if (item.id === active?.id)
                    setActiveId((items[n + 1] ?? items[n - 1]).id)
                  onItemsChange(items.filter((x) => x.id !== item.id))
                }}
                onMove={(from) => {
                  const next = items.filter((x) => x.id !== from)
                  const moved = items.find((x) => x.id === from)
                  if (moved && from !== item.id)
                    onItemsChange([
                      ...next.slice(0, n),
                      moved,
                      ...next.slice(n),
                    ])
                }}
                onShift={(by) => {
                  const next = [...items]
                  const [moved] = next.splice(n, 1)
                  next.splice(Math.max(0, n + by), 0, moved)
                  onItemsChange(next)
                }}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Add file"
            title="Add file"
            disabled={items.length >= maxItems}
            onClick={() => files.current?.click()}
            className="mx-[5px] flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-wa-outline outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-[0.38]"
          >
            <IcAdd />
          </button>
          <input
            ref={files}
            type="file"
            multiple
            hidden
            accept={accept}
            onChange={(e) => {
              addFiles(Array.from(e.target.files ?? []))
              e.target.value = ""
            }}
          />
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {recipient && (
            <span className="hidden max-w-[160px] truncate text-sm text-muted-foreground lg:block">
              {recipient}
            </span>
          )}
          {onSchedule && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Schedule message"
              disabled={busy || !items.length}
              onClick={() => deliver(onSchedule)}
            >
              <IcSchedule />
            </Button>
          )}
          <button
            type="button"
            aria-label={
              items.length === 1 ? "Send" : `Send ${items.length} selected`
            }
            aria-busy={busy || undefined}
            disabled={busy || !items.length}
            onClick={() => deliver(onSend)}
            className="relative flex size-[60px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-[0.38] motion-reduce:transition-none"
          >
            {busy ? (
              <Spinner
                size={28}
                aria-label="Preparing"
                className="text-current"
              />
            ) : (
              <IcSendFilled className="size-7 rtl:-scale-x-100" />
            )}
            {items.length > 1 && (
              <span
                aria-hidden
                className="absolute -top-0.5 -right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-base leading-none text-[#243545] shadow-[0_1px_3px_rgba(11,20,26,.4)]"
              >
                {items.length}
              </span>
            )}
          </button>
        </div>
      </footer>

      {dropping && (
        <div className="pointer-events-none absolute inset-3 z-20 flex items-center justify-center rounded-2xl border-2 border-dashed border-primary bg-background/90 text-xl">
          Drag file here
        </div>
      )}

      <Dialog open={discarding} onOpenChange={setDiscarding}>
        <DialogContent size="md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Discard selection?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button variant="borderless" onClick={() => setDiscarding(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={onClose}>
              Discard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={voNux} onOpenChange={setVoNux}>
        <DialogContent size="md" aria-describedby={undefined}>
          <DialogHeader>
            <IcViewOnce className="size-10 text-primary" />
            <DialogTitle>View once messages give you more privacy</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <p>
              When you send a photo, video or voice message, it disappears from
              the chat after it is opened.
            </p>
            <p>
              For added privacy, the recipient can&apos;t share, forward, copy,
              save, or take a screenshot of it.
            </p>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                setVoNux(false)
                setVoNuxSeen(true)
                setViewOnce(true)
              }}
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** Toolbar button that opens a picker; `children` receives a function that closes it. */
function PickerButton({
  open,
  onOpenChange,
  label,
  icon,
  active,
  side = "bottom",
  className,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  label: string
  icon: React.ReactNode
  active?: boolean
  side?: "top" | "bottom"
  className?: string
  children: (close: () => void) => React.ReactNode
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <ToolButton
          label={label}
          title={label}
          active={active}
          className={className}
        >
          {icon}
        </ToolButton>
      </PopoverTrigger>
      <PopoverContent side={side} className="w-auto overflow-hidden p-0">
        {children(() => onOpenChange(false))}
      </PopoverContent>
    </Popover>
  )
}

/** Filmstrip tile. Drag it, or press Alt + arrow, to change the order. */
function Thumb({
  item,
  label,
  selected,
  onSelect,
  onRemove,
  onMove,
  onShift,
}: {
  item: ComposerMedia
  label: string
  selected: boolean
  onSelect: () => void
  onRemove: () => void
  onMove: (id: string) => void
  onShift: (by: 1 | -1) => void
}) {
  return (
    <div
      role="option"
      aria-selected={selected}
      aria-label={label}
      tabIndex={0}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/x-media-id", item.id)
        e.dataTransfer.effectAllowed = "move"
      }}
      onDragOver={(e) =>
        e.dataTransfer.types.includes("text/x-media-id") && e.preventDefault()
      }
      onDrop={(e) => {
        const id = e.dataTransfer.getData("text/x-media-id")
        if (!id) return
        e.preventDefault()
        onMove(id)
      }}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight"))
          onShift(e.key === "ArrowLeft" ? -1 : 1)
        else if (e.key === "Enter" || e.key === " ") onSelect()
        else if (e.key === "Delete" || e.key === "Backspace") onRemove()
        else return
        e.preventDefault()
      }}
      className={cn(
        "group/thumb relative mx-[5px] my-2 size-[52px] shrink-0 cursor-pointer overflow-hidden rounded-[5px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      )}
    >
      {item.type === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.src}
          alt=""
          draggable={false}
          className="size-full object-cover"
        />
      ) : item.type === "video" ? (
        <video
          src={item.src}
          muted
          preload="metadata"
          className="size-full object-cover"
        />
      ) : (
        <span className="flex size-full items-center justify-center bg-wa-elevated-emphasized text-[10px] font-semibold uppercase">
          {item.name?.split(".").pop()}
        </span>
      )}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit]",
          selected
            ? "shadow-[inset_0_0_0_3px_var(--primary)]"
            : "shadow-[inset_0_0_0_1px_var(--border)]"
        )}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-wa-dimmer opacity-0 transition-opacity group-hover/thumb:opacity-100"
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label="Remove attachment"
        onClick={(e) => {
          e.stopPropagation()
          onRemove()
        }}
        className="absolute end-px top-px flex size-6 cursor-pointer items-center justify-center text-white opacity-0 group-hover/thumb:opacity-100"
      >
        <IcClose className="size-5" />
      </button>
    </div>
  )
}

export { MediaComposer, useMediaComposer }
