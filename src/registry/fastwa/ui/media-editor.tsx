"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Photo editor engine and canvas. Every edit is data
 * (`MediaEdits`) in pixels of the upright photo, and the preview and the
 * exported file are painted by the same function, so what you see is what is
 * sent. `MediaComposer` adds the toolbars around it.
 */

const COLORS = {
  black: "#434343",
  gray: "#9da0a9",
  white: "#ffffff",
  blue: "#33ceff",
  green: "#64dc2f",
  purple: "#bd73ff",
  orange: "#f49226",
  red: "#ff4a4a",
} as const
const THICKNESSES = [8, 12, 18, 24]

const FONTS = {
  sans: { label: "Sans Serif", family: "sans-serif", weight: "normal" },
  serif: {
    label: "Serif",
    family: '"Droid Serif", Georgia, serif',
    weight: "normal",
  },
  norican: {
    label: "Norican",
    family: 'Norican, "Snell Roundhand", "Brush Script MT", cursive',
    weight: "normal",
  },
  bryndan: {
    label: "Bryndan Write",
    family: '"Bryndan-Write", "Bradley Hand", "Comic Sans MS", cursive',
    weight: "normal",
  },
  oswald: {
    label: "Oswald",
    family: 'Oswald, "Arial Narrow", Impact, sans-serif',
    weight: "bold",
  },
} as const

const FILTERS = {
  none: "None",
  pop: "Pop",
  bw: "B&W",
  cool: "Cool",
  chrome: "Chrome",
  film: "Film",
} as const

export type MediaFont = keyof typeof FONTS
export type MediaFilter = keyof typeof FILTERS
type Box = { x: number; y: number; w: number; h: number; rotation: number }

/** `x` / `y` are the centre. */
export type MediaLayer = { id: string } & (
  | { type: "paint"; color: string; width: number; points: [number, number][] }
  | {
      type: "line"
      arrow: boolean
      from: [number, number]
      to: [number, number]
      stroke: string
      width: number
    }
  | ({
      type: "shape"
      shape: "rectangle" | "circle"
      fill: string | null
      stroke: string | null
      width: number
    } & Box)
  | ({ type: "blur"; mode: "pixelate" | "smooth"; radius: number } & Box)
  | ({ type: "image"; src: string } & Box)
  | ({ type: "emoji"; emoji: string } & Box)
  | {
      type: "text"
      x: number
      y: number
      rotation: number
      size: number
      text: string
      color: string
      font: MediaFont
      align: "left" | "center" | "right"
      background: boolean
    }
)
type LayerOf<T extends MediaLayer["type"]> = Extract<MediaLayer, { type: T }>

export type MediaCrop = { x: number; y: number; w: number; h: number }
export type MediaEdits = {
  rotation: 0 | 90 | 180 | 270
  crop: MediaCrop | null
  filter: MediaFilter
  layers: MediaLayer[]
}

const NO_EDITS: MediaEdits = {
  rotation: 0,
  crop: null,
  filter: "none",
  layers: [],
}
const hasEdits = (e?: MediaEdits) =>
  !!e &&
  (e.rotation !== 0 ||
    e.crop !== null ||
    e.filter !== "none" ||
    e.layers.length > 0)
const layerId = () => `l${Math.random().toString(36).slice(2, 10)}`

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 190
}

/* ------------------------------------------------------------- geometry */

const rad = (deg: number) => (deg * Math.PI) / 180
const turn = (x: number, y: number, deg: number): [number, number] => {
  const c = Math.cos(rad(deg))
  const s = Math.sin(rad(deg))
  return [x * c - y * s, x * s + y * c]
}
const sizeOf = (img: HTMLImageElement, rotation: number) =>
  rotation % 180
    ? { w: img.naturalHeight, h: img.naturalWidth }
    : { w: img.naturalWidth, h: img.naturalHeight }

/** A quarter turn clockwise of the photo and everything on it. */
function rotateClockwise(edits: MediaEdits, height: number): MediaEdits {
  const p = ([x, y]: [number, number]): [number, number] => [height - y, x]
  const c = edits.crop
  return {
    ...edits,
    rotation: ((edits.rotation + 90) % 360) as MediaEdits["rotation"],
    crop: c && { x: height - c.y - c.h, y: c.x, w: c.h, h: c.w },
    layers: edits.layers.map((l) => {
      if (l.type === "paint") return { ...l, points: l.points.map(p) }
      if (l.type === "line") return { ...l, from: p(l.from), to: p(l.to) }
      const [x, y] = p([l.x, l.y])
      return { ...l, x, y, rotation: (l.rotation + 90) % 360 }
    }),
  }
}
function rotateEdits(
  edits: MediaEdits,
  img: HTMLImageElement,
  direction: 1 | -1
) {
  let next = edits
  for (let i = 0; i < (direction === 1 ? 1 : 3); i++)
    next = rotateClockwise(next, sizeOf(img, next.rotation).h)
  return next
}

/* ------------------------------------------------------------- text */

const fontOf = (l: LayerOf<"text">) =>
  `${FONTS[l.font].weight} ${l.size}px ${FONTS[l.font].family}`
let ruler: CanvasRenderingContext2D | null = null
/** 18px text on 30px lines with 8px side padding, scaled with the font size. */
function measureText(l: LayerOf<"text">, text = l.text) {
  ruler ??= document.createElement("canvas").getContext("2d")!
  ruler.font = fontOf(l)
  const lines = text.split("\n")
  const widths = lines.map((t) => ruler!.measureText(t).width)
  const unit = l.size / 18
  return {
    lines,
    widths,
    unit,
    line: 30 * unit,
    pad: 8 * unit,
    w: Math.max(...widths, 1) + 16 * unit,
    h: lines.length * 30 * unit,
  }
}
function boxOf(l: Exclude<MediaLayer, { type: "paint" | "line" }>): Box {
  if (l.type !== "text") return l
  const { w, h } = measureText(l, l.text || "Type something")
  return { x: l.x, y: l.y, rotation: l.rotation, w, h }
}

/* ------------------------------------------------------------- pixels */

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas")
  c.width = Math.max(1, Math.round(w))
  c.height = Math.max(1, Math.round(h))
  return c
}

const PRESETS: Record<
  MediaFilter,
  { brightness: number; contrast: number; enhance: number; overlay?: string }
> = {
  none: { brightness: 0, contrast: 0, enhance: 0 },
  pop: { brightness: 0.1, contrast: 4, enhance: 0.5 },
  bw: { brightness: 0.1, contrast: 0.1, enhance: 0.1 },
  cool: { brightness: -0.1, contrast: -5, enhance: 1 },
  chrome: { brightness: 0.1, contrast: 15, enhance: 0.1, overlay: "#11053b" },
  film: { brightness: 0.1, contrast: 4, enhance: 0.5, overlay: "#002e7a" },
}

/** The client's presets with the same maths as its canvas library (Konva). */
function applyFilter(canvas: HTMLCanvasElement, filter: MediaFilter) {
  if (filter === "none") return
  const ctx = canvas.getContext("2d")!
  const preset = PRESETS[filter]
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const d = image.data
  const gain = ((preset.contrast + 100) / 100) ** 2
  const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v)
  const min = [255, 255, 255]
  const max = [0, 0, 0]
  for (let i = 0; i < d.length; i += 4)
    for (let k = 0; k < 3; k++) {
      const v = clamp(
        ((clamp(d[i + k] + preset.brightness * 255) / 255 - 0.5) * gain + 0.5) *
          255
      )
      d[i + k] = v
      if (v < min[k]) min[k] = v
      if (v > max[k]) max[k] = v
    }
  const low = min.map((v) => v - preset.enhance * v)
  const span = max.map((v, k) =>
    v === min[k] ? 1 : (v + preset.enhance * (255 - v) - low[k]) / (v - min[k])
  )
  // Cool: value 2^0.1, saturation 2^-0.5, then 20% of rgb(50, 160, 255).
  const v = 2 ** 0.1
  const s = v * 2 ** -0.5
  for (let i = 0; i < d.length; i += 4) {
    let r = (d[i] - min[0]) * span[0] + low[0]
    let g = (d[i + 1] - min[1]) * span[1] + low[1]
    let b = (d[i + 2] - min[2]) * span[2] + low[2]
    if (filter === "bw") r = g = b = 0.34 * r + 0.5 * g + 0.16 * b
    if (filter === "cool") {
      const luma = (0.299 * r + 0.587 * g + 0.114 * b) * (v - s)
      r = (luma + s * r) * 0.8 + 10
      g = (luma + s * g) * 0.8 + 32
      b = (luma + s * b) * 0.8 + 51
    }
    d[i] = r
    d[i + 1] = g
    d[i + 2] = b
  }
  ctx.putImageData(image, 0, 0)
  if (preset.overlay) {
    ctx.globalCompositeOperation = "screen"
    ctx.fillStyle = preset.overlay
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.globalCompositeOperation = "source-over"
  }
}

const cache = new WeakMap<object, Map<string, HTMLCanvasElement>>()
/** Keeps the few most recent bitmaps derived from a source. */
function derived(source: object, key: string, make: () => HTMLCanvasElement) {
  let entries = cache.get(source)
  if (!entries) cache.set(source, (entries = new Map()))
  let hit = entries.get(key)
  if (!hit) {
    hit = make()
    entries.set(key, hit)
    if (entries.size > 8) entries.delete(entries.keys().next().value!)
  }
  return hit
}

/** The photo turned upright with its filter, at full size. */
const basePhoto = (
  img: HTMLImageElement,
  rotation: number,
  filter: MediaFilter
) =>
  derived(img, `${rotation}|${filter}`, () => {
    const { w, h } = sizeOf(img, rotation)
    const c = makeCanvas(w, h)
    const ctx = c.getContext("2d")!
    ctx.translate(c.width / 2, c.height / 2)
    ctx.rotate(rad(rotation))
    ctx.drawImage(
      img,
      -img.naturalWidth / 2,
      -img.naturalHeight / 2,
      img.naturalWidth,
      img.naturalHeight
    )
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    applyFilter(c, filter)
    return c
  })

/** Three box passes, close to a gaussian. Canvas `filter` is missing in Safari. */
function boxBlur(canvas: HTMLCanvasElement, r: number) {
  const ctx = canvas.getContext("2d")!
  const { width: w, height: h } = canvas
  const image = ctx.getImageData(0, 0, w, h)
  let a = new Float32Array(image.data)
  let b = new Float32Array(a.length)
  const pass = (n: number, m: number, step: number, jump: number) => {
    for (let j = 0; j < m; j++)
      for (let k = 0; k < 4; k++) {
        const at = (i: number) =>
          j * jump + Math.min(n - 1, Math.max(0, i)) * step + k
        let sum = 0
        for (let i = -r; i <= r; i++) sum += a[at(i)]
        for (let i = 0; i < n; i++) {
          b[at(i)] = sum / (2 * r + 1)
          sum += a[at(i + r + 1)] - a[at(i - r)]
        }
      }
    ;[a, b] = [b, a]
  }
  for (let i = 0; i < 3; i++) {
    pass(w, h, 4, w * 4)
    pass(h, w, w * 4, 4)
  }
  image.data.set(a)
  ctx.putImageData(image, 0, 0)
}

function blurred(
  base: HTMLCanvasElement,
  mode: "pixelate" | "smooth",
  radius: number
) {
  // The 10-100 slider follows the photo, so a blur looks the same at any resolution.
  const strength = (radius * Math.max(base.width, base.height)) / 1000
  const factor = Math.max(1, mode === "pixelate" ? strength / 2 : strength / 6)
  return derived(base, `${mode}|${radius}`, () => {
    const c = makeCanvas(base.width / factor, base.height / factor)
    const ctx = c.getContext("2d")!
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(base, 0, 0, c.width, c.height)
    if (mode === "smooth") boxBlur(c, 3)
    return c
  })
}

/* ------------------------------------------------------------- painting */

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const q = Math.min(r, w / 2, h / 2)
  ctx.moveTo(x + q, y)
  ctx.arcTo(x + w, y, x + w, y + h, q)
  ctx.arcTo(x + w, y + h, x, y + h, q)
  ctx.arcTo(x, y + h, x, y, q)
  ctx.arcTo(x, y, x + w, y, q)
  ctx.closePath()
}

function paintText(ctx: CanvasRenderingContext2D, l: LayerOf<"text">) {
  const { lines, widths, unit, line, pad, w, h } = measureText(l)
  const left = (i: number) =>
    l.align === "left"
      ? 0
      : l.align === "right"
        ? w - widths[i] - 2 * pad
        : (w - widths[i]) / 2 - pad
  if (l.background) {
    ctx.save()
    ctx.shadowColor = "rgba(0,0,0,.32)"
    ctx.shadowBlur = 6 * unit
    ctx.shadowOffsetY = unit
    ctx.fillStyle = isLight(l.color) ? COLORS.black : COLORS.white
    ctx.beginPath()
    lines.forEach(
      (t, i) =>
        t &&
        roundRect(
          ctx,
          left(i) - w / 2,
          i * line - h / 2,
          widths[i] + 2 * pad,
          line + (i < lines.length - 1 ? 1 : 0),
          5 * unit
        )
    )
    ctx.fill()
    ctx.restore()
  }
  ctx.font = fontOf(l)
  ctx.fillStyle = l.color
  ctx.textBaseline = "middle"
  ctx.textAlign = "left"
  lines.forEach((t, i) =>
    ctx.fillText(t, left(i) + pad - w / 2, (i + 0.5) * line - h / 2)
  )
}

function paintLayer(
  ctx: CanvasRenderingContext2D,
  l: MediaLayer,
  base: HTMLCanvasElement,
  assets: Map<string, HTMLImageElement>
) {
  ctx.save()
  ctx.lineCap = ctx.lineJoin = "round"
  if (l.type === "paint") {
    ctx.strokeStyle = l.color
    ctx.lineWidth = l.width
    ctx.beginPath()
    const p = l.points
    ctx.moveTo(...p[0])
    if (p.length < 3) ctx.lineTo(...p[p.length - 1])
    else {
      for (let i = 1; i < p.length - 1; i++)
        ctx.quadraticCurveTo(
          ...p[i],
          (p[i][0] + p[i + 1][0]) / 2,
          (p[i][1] + p[i + 1][1]) / 2
        )
      ctx.lineTo(...p[p.length - 1])
    }
    ctx.stroke()
  } else if (l.type === "line") {
    const [[x1, y1], [x2, y2]] = [l.from, l.to]
    ctx.strokeStyle = l.stroke
    ctx.lineWidth = l.width
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    if (l.arrow) {
      const a = Math.atan2(y2 - y1, x2 - x1)
      for (const side of [-1, 1]) {
        ctx.moveTo(x2, y2)
        ctx.lineTo(
          x2 - Math.cos(a + (side * Math.PI) / 6) * l.width * 4,
          y2 - Math.sin(a + (side * Math.PI) / 6) * l.width * 4
        )
      }
    }
    ctx.stroke()
  } else if (l.type === "blur") {
    const small = blurred(base, l.mode, l.radius)
    ctx.beginPath()
    for (const [i, [cx, cy]] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].entries()) {
      const [x, y] = turn((cx * l.w) / 2, (cy * l.h) / 2, l.rotation)
      ctx[i ? "lineTo" : "moveTo"](l.x + x, l.y + y)
    }
    ctx.clip()
    ctx.imageSmoothingEnabled = l.mode === "smooth"
    ctx.drawImage(small, 0, 0, base.width, base.height)
  } else {
    ctx.translate(l.x, l.y)
    ctx.rotate(rad(l.rotation))
    if (l.type === "text") paintText(ctx, l)
    else if (l.type === "emoji") {
      ctx.font = `${l.w * 0.86}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(l.emoji, 0, l.w * 0.06)
    } else if (l.type === "image") {
      const img = assets.get(l.src)
      if (img) ctx.drawImage(img, -l.w / 2, -l.h / 2, l.w, l.h)
    } else {
      ctx.beginPath()
      if (l.shape === "circle")
        ctx.ellipse(0, 0, l.w / 2, l.h / 2, 0, 0, Math.PI * 2)
      else ctx.rect(-l.w / 2, -l.h / 2, l.w, l.h)
      if (l.fill) {
        ctx.fillStyle = l.fill
        ctx.fill()
      }
      if (l.stroke) {
        ctx.strokeStyle = l.stroke
        ctx.lineWidth = l.width
        ctx.lineJoin = "miter"
        ctx.stroke()
      }
    }
  }
  ctx.restore()
}

/** Paints `frame` (photo pixels) over the whole canvas. */
function paintMedia(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  edits: MediaEdits,
  frame: MediaCrop,
  assets: Map<string, HTMLImageElement>,
  hidden?: string
) {
  const ctx = canvas.getContext("2d")!
  const base = basePhoto(img, edits.rotation, edits.filter)
  const k = canvas.width / frame.w
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.setTransform(
    k,
    0,
    0,
    canvas.height / frame.h,
    -frame.x * k,
    (-frame.y * canvas.height) / frame.h
  )
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(base, 0, 0)
  for (const l of edits.layers)
    if (l.id !== hidden) paintLayer(ctx, l, base, assets)
}

/* ------------------------------------------------------------- loading and export */

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    // Without CORS the canvas is tainted and nothing can be exported.
    if (/^https?:/.test(src)) img.crossOrigin = "anonymous"
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error("The image could not be loaded"))
    img.src = src
  })
}

/** Loads a photo. `image` is null while loading. */
function useImage(src: string | undefined) {
  const [state, setState] = React.useState<{
    src?: string
    image: HTMLImageElement | null
    failed: boolean
  }>({ image: null, failed: false })
  React.useEffect(() => {
    if (!src) return
    let live = true
    loadImage(src).then(
      (image) => live && setState({ src, image, failed: false }),
      () => live && setState({ src, image: null, failed: true })
    )
    return () => {
      live = false
    }
  }, [src])
  return state.src === src ? state : { image: null, failed: false }
}

async function loadAssets(edits: MediaEdits) {
  const srcs = [
    ...new Set(
      edits.layers.flatMap((l) => (l.type === "image" ? [l.src] : []))
    ),
  ]
  return new Map(
    await Promise.all(srcs.map(async (s) => [s, await loadImage(s)] as const))
  )
}

/** Longest side of a photo sent in standard quality; HD goes up to 4096px. */
const STANDARD_SIZE = 1600

/** Renders the edited photo to a file. Rejects when the photo cannot be read (no CORS). */
async function exportMedia(
  src: string,
  edits: MediaEdits = NO_EDITS,
  {
    maxSize = STANDARD_SIZE,
    type = "image/jpeg",
  }: { maxSize?: number; type?: string } = {}
) {
  const [img, assets] = await Promise.all([loadImage(src), loadAssets(edits)])
  const full = sizeOf(img, edits.rotation)
  const frame = edits.crop ?? { x: 0, y: 0, ...full }
  const k = Math.min(1, maxSize / Math.max(frame.w, frame.h))
  const canvas = makeCanvas(frame.w * k, frame.h * k)
  paintMedia(canvas, img, edits, frame, assets)
  if (type === "image/jpeg") {
    const ctx = canvas.getContext("2d")!
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = "destination-over"
    ctx.fillStyle = "#fff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) =>
        b ? resolve(b) : reject(new Error("The photo could not be exported")),
      type,
      0.92
    )
  )
}

/* ------------------------------------------------------------- canvas */

/** Pen cursor of the web client: dark with a white outline, readable on any photo. */
const PEN_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="#111b21" stroke="#fff" stroke-linejoin="round"/></svg>'
)}") 3 21, crosshair`

export type MediaEditorMode = "crop" | "filter" | "paint" | null

/** Calls `onMove` until the pointer is released. */
function drag(
  e: React.PointerEvent,
  onMove: (e: PointerEvent) => void,
  onEnd?: () => void
) {
  e.preventDefault()
  const move = (ev: PointerEvent) => ev.pointerId === e.pointerId && onMove(ev)
  const end = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return
    window.removeEventListener("pointermove", move)
    window.removeEventListener("pointerup", end)
    window.removeEventListener("pointercancel", end)
    onEnd?.()
  }
  window.addEventListener("pointermove", move)
  window.addEventListener("pointerup", end)
  window.addEventListener("pointercancel", end)
}

const HANDLES = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
] as const
/** 8px dot with a larger invisible target. */
const dot =
  "absolute size-2 -translate-x-1/2 -translate-y-1/2 touch-none rounded-full bg-white shadow-[0_0_0_1px_#000] after:absolute after:-inset-2.5 after:content-['']"
const resizeCursor = (hx: number, hy: number) =>
  hx === 0
    ? "ns-resize"
    : hy === 0
      ? "ew-resize"
      : hx === hy
        ? "nwse-resize"
        : "nesw-resize"

/** Photo, layers and the handles of the selected layer. */
function MediaEditorCanvas({
  className,
  image,
  edits,
  onEditsChange,
  mode,
  previewFilter,
  paint,
  selectedId,
  onSelect,
  editingId,
  onEditingChange,
  scale,
  onScaleChange,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect" | "children"> & {
  image: HTMLImageElement
  edits: MediaEdits
  /** `final: false` while dragging; only final changes belong in the undo history. */
  onEditsChange: (edits: MediaEdits, final: boolean) => void
  mode: MediaEditorMode
  /** Filter under the pointer, shown before it is applied. */
  previewFilter?: MediaFilter | null
  paint: { color: string; width: number }
  selectedId: string | null
  onSelect: (id: string | null) => void
  /** Text layer being typed in. */
  editingId: string | null
  onEditingChange: (id: string | null) => void
  /** Screen pixels per photo pixel. The canvas measures it: start with 0. */
  scale: number
  onScaleChange: (scale: number) => void
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const assetsRef = React.useRef<Map<string, HTMLImageElement> | null>(null)
  const full = sizeOf(image, edits.rotation)
  const frame =
    mode === "crop" || !edits.crop ? { x: 0, y: 0, ...full } : edits.crop
  React.useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new ResizeObserver(([{ contentRect: room }]) => {
      if (room.width && room.height)
        onScaleChange(Math.min(1, room.width / frame.w, room.height / frame.h))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [frame.w, frame.h, onScaleChange])

  const filter = previewFilter ?? edits.filter
  const repaint = () => {
    const el = canvas.current
    if (!el || !scale) return
    const dpr = window.devicePixelRatio || 1
    el.width = Math.max(1, Math.round(frame.w * scale * dpr))
    el.height = Math.max(1, Math.round(frame.h * scale * dpr))
    paintMedia(
      el,
      image,
      { ...edits, filter },
      frame,
      assetsRef.current ?? new Map(),
      editingId ?? undefined
    )
  }
  React.useLayoutEffect(repaint)

  const repaintLater = React.useEffectEvent(repaint)
  React.useEffect(() => {
    const assets = (assetsRef.current ??= new Map())
    const missing = edits.layers.flatMap((l) =>
      l.type === "image" && !assets.has(l.src) ? [l.src] : []
    )
    if (!missing.length) return
    let live = true
    Promise.all(
      missing.map((s) => loadImage(s).then((i) => assets.set(s, i)))
    ).then(
      () => live && repaintLater(),
      () => {}
    )
    return () => {
      live = false
    }
  }, [edits.layers])

  const point = (e: { clientX: number; clientY: number }): [number, number] => {
    const r = stage.current!.getBoundingClientRect()
    return [
      (e.clientX - r.left) / scale + frame.x,
      (e.clientY - r.top) / scale + frame.y,
    ]
  }
  const replace = (next: MediaLayer, final: boolean) =>
    onEditsChange(
      {
        ...edits,
        layers: edits.layers.map((l) => (l.id === next.id ? next : l)),
      },
      final
    )

  /** Runs a layer drag and records it once, when it ends. */
  const transform = (
    e: React.PointerEvent,
    change: (e: PointerEvent) => MediaLayer
  ) => {
    e.stopPropagation()
    let last: MediaLayer | null = null
    drag(
      e,
      (ev) => replace((last = change(ev)), false),
      () => last && replace(last, true)
    )
  }

  const hit = ([x, y]: [number, number]) =>
    edits.layers.findLast((l) => {
      if (l.type === "paint") return false
      if (l.type === "line") {
        const [dx, dy] = [l.to[0] - l.from[0], l.to[1] - l.from[1]]
        const t = Math.min(
          1,
          Math.max(
            0,
            ((x - l.from[0]) * dx + (y - l.from[1]) * dy) /
              (dx * dx + dy * dy || 1)
          )
        )
        return (
          Math.hypot(x - l.from[0] - t * dx, y - l.from[1] - t * dy) <
          l.width / 2 + 8 / scale
        )
      }
      const b = boxOf(l)
      const [lx, ly] = turn(x - b.x, y - b.y, -b.rotation)
      return (
        Math.abs(lx) <= b.w / 2 + 4 / scale &&
        Math.abs(ly) <= b.h / 2 + 4 / scale
      )
    })

  const move = (e: React.PointerEvent, l: MediaLayer) => {
    const [sx, sy] = point(e)
    transform(e, (ev) => {
      const [x, y] = point(ev)
      const [dx, dy] = [x - sx, y - sy]
      if (l.type === "paint") return l
      if (l.type === "line")
        return {
          ...l,
          from: [l.from[0] + dx, l.from[1] + dy],
          to: [l.to[0] + dx, l.to[1] + dy],
        }
      return { ...l, x: l.x + dx, y: l.y + dy }
    })
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || mode === "crop" || mode === "filter") return
    const start = point(e)
    if (mode === "paint") {
      let stroke: MediaLayer = {
        id: layerId(),
        type: "paint",
        color: paint.color,
        width: paint.width / scale,
        points: [start],
      }
      const commit = (final: boolean) =>
        onEditsChange({ ...edits, layers: [...edits.layers, stroke] }, final)
      commit(false)
      drag(
        e,
        (ev) => {
          stroke = {
            ...(stroke as LayerOf<"paint">),
            points: [...(stroke as LayerOf<"paint">).points, point(ev)],
          }
          commit(false)
        },
        () => commit(true)
      )
      return
    }
    const layer = hit(start)
    onSelect(layer?.id ?? null)
    if (layer) move(e, layer)
  }

  const selected = mode
    ? undefined
    : edits.layers.find((l) => l.id === selectedId)
  const editing = edits.layers.find(
    (l): l is LayerOf<"text"> => l.id === editingId && l.type === "text"
  )

  return (
    <div
      ref={box}
      data-slot="media-editor-canvas"
      className={cn(
        "flex min-h-0 min-w-0 flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      <div
        ref={stage}
        className="relative shrink-0 touch-none shadow-[0_3px_12px_rgba(0,0,0,.16)] select-none"
        style={{
          width: frame.w * scale,
          height: frame.h * scale,
          cursor: mode === "paint" ? PEN_CURSOR : undefined,
        }}
        onPointerDown={onPointerDown}
        onDoubleClick={(e) => {
          const l = mode ? undefined : hit(point(e))
          if (l?.type === "text") onEditingChange(l.id)
        }}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="Photo preview"
          className="block size-full"
        />
        {mode === "crop" && (
          <CropFrame
            crop={edits.crop ?? { x: 0, y: 0, ...full }}
            full={full}
            scale={scale}
            onChange={(crop, final) => onEditsChange({ ...edits, crop }, final)}
          />
        )}
        {selected && !editing && selected.type === "line" && (
          <LineHandles
            layer={selected}
            frame={frame}
            scale={scale}
            point={point}
            transform={transform}
          />
        )}
        {selected &&
          !editing &&
          selected.type !== "line" &&
          selected.type !== "paint" && (
            <LayerHandles
              layer={selected}
              frame={frame}
              scale={scale}
              point={point}
              transform={transform}
            />
          )}
        {editing && (
          <TextInput
            key={editing.id}
            layer={editing}
            frame={frame}
            scale={scale}
            onChange={(text) => replace({ ...editing, text }, false)}
            onDone={() => onEditingChange(null)}
          />
        )}
      </div>
    </div>
  )
}

type HandleProps<L> = {
  layer: L
  frame: MediaCrop
  scale: number
  point: (e: PointerEvent) => [number, number]
  transform: (
    e: React.PointerEvent,
    change: (e: PointerEvent) => MediaLayer
  ) => void
}

function LineHandles({
  layer,
  frame,
  scale,
  point,
  transform,
}: HandleProps<LayerOf<"line">>) {
  return (["from", "to"] as const).map((end) => (
    <span
      key={end}
      className={cn(dot, "cursor-move")}
      style={{
        left: (layer[end][0] - frame.x) * scale,
        top: (layer[end][1] - frame.y) * scale,
      }}
      onPointerDown={(e) =>
        transform(e, (ev) => ({ ...layer, [end]: point(ev) }))
      }
    />
  ))
}

function LayerHandles({
  layer,
  frame,
  scale,
  point,
  transform,
}: HandleProps<Exclude<MediaLayer, { type: "paint" | "line" }>>) {
  const b = boxOf(layer)
  const free = layer.type === "shape" || layer.type === "blur"
  const resize = (hx: number, hy: number) => (e: React.PointerEvent) =>
    transform(e, (ev) => {
      // Everything is measured from the opposite corner, which stays put.
      const [ox, oy] = turn((-hx * b.w) / 2, (-hy * b.h) / 2, b.rotation)
      const [px, py] = point(ev)
      const [lx, ly] = turn(px - b.x - ox, py - b.y - oy, -b.rotation)
      const least = 16 / scale
      let w = hx ? Math.max(least, lx * hx) : b.w
      let h = hy ? Math.max(least, ly * hy) : b.h
      if (!free) {
        const k = Math.max(w / b.w, h / b.h)
        w = b.w * k
        h = b.h * k
      }
      const [cx, cy] = turn((hx * w) / 2, (hy * h) / 2, b.rotation)
      const at = { x: b.x + ox + cx, y: b.y + oy + cy }
      return layer.type === "text"
        ? { ...layer, ...at, size: layer.size * (w / b.w) }
        : { ...layer, ...at, w, h }
    })
  return (
    <div
      className="pointer-events-none absolute [&>*]:pointer-events-auto"
      style={{
        left: (b.x - frame.x) * scale,
        top: (b.y - frame.y) * scale,
        width: b.w * scale,
        height: b.h * scale,
        transform: `translate(-50%, -50%) rotate(${b.rotation}deg)`,
      }}
    >
      {HANDLES.filter(([x, y]) => free || (x === 1 && y === 1)).map(
        ([x, y]) => (
          <span
            key={`${x}${y}`}
            className={dot}
            style={{
              left: `${(x + 1) * 50}%`,
              top: `${(y + 1) * 50}%`,
              cursor: resizeCursor(x, y),
            }}
            onPointerDown={resize(x, y)}
          />
        )
      )}
      <span
        className={cn(dot, "left-1/2 cursor-grab")}
        style={{ top: -16 }}
        onPointerDown={(e) =>
          transform(e, (ev) => {
            const [x, y] = point(ev)
            let deg =
              ((Math.atan2(y - b.y, x - b.x) * 180) / Math.PI + 450) % 360
            // Snaps to right angles within 10 degrees.
            const right = Math.round(deg / 90) * 90
            if (Math.abs(deg - right) < 10) deg = right % 360
            return { ...layer, rotation: deg }
          })
        }
      />
    </div>
  )
}

function TextInput({
  layer,
  frame,
  scale,
  onChange,
  onDone,
}: {
  layer: LayerOf<"text">
  frame: MediaCrop
  scale: number
  onChange: (text: string) => void
  onDone: () => void
}) {
  const ref = React.useRef<HTMLTextAreaElement>(null)
  React.useEffect(() => {
    ref.current?.focus()
    ref.current?.select()
  }, [])
  const b = boxOf(layer)
  const size = layer.size * scale
  return (
    <textarea
      ref={ref}
      value={layer.text}
      onChange={(e) => onChange(e.target.value)}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === "Escape") onDone()
      }}
      placeholder="Type something"
      aria-label="Type something"
      rows={1}
      wrap="off"
      spellCheck={false}
      className="absolute resize-none overflow-hidden rounded-[5px] border-0 bg-transparent whitespace-pre outline-2 outline-[#52f818] outline-solid placeholder:text-current placeholder:opacity-60"
      style={{
        left: (b.x - frame.x) * scale,
        top: (b.y - frame.y) * scale,
        // Room for the next character, so typing never scrolls the field.
        width: b.w * scale + size,
        height: b.h * scale,
        transform: `translate(-50%, -50%) rotate(${b.rotation}deg)`,
        padding: `0 ${(8 / 18) * size}px`,
        fontSize: size,
        lineHeight: 30 / 18,
        fontFamily: FONTS[layer.font].family,
        fontWeight: FONTS[layer.font].weight,
        textAlign: layer.align,
        color: layer.color,
        background: layer.background
          ? isLight(layer.color)
            ? COLORS.black
            : COLORS.white
          : undefined,
      }}
    />
  )
}

/** Movable, resizable window over a 60% black veil. Arrow keys move it. */
function CropFrame({
  crop,
  full,
  scale,
  onChange,
}: {
  crop: MediaCrop
  full: { w: number; h: number }
  scale: number
  onChange: (crop: MediaCrop, final: boolean) => void
}) {
  const least = Math.min(20 / scale, full.w, full.h)
  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v))
  const start =
    (change: (dx: number, dy: number) => MediaCrop) =>
    (e: React.PointerEvent) => {
      e.stopPropagation()
      let last: MediaCrop | null = null
      drag(
        e,
        (ev) =>
          onChange(
            (last = change(
              (ev.clientX - e.clientX) / scale,
              (ev.clientY - e.clientY) / scale
            )),
            false
          ),
        () => last && onChange(last, true)
      )
    }
  const move = (dx: number, dy: number) => ({
    ...crop,
    x: clamp(crop.x + dx, 0, full.w - crop.w),
    y: clamp(crop.y + dy, 0, full.h - crop.h),
  })
  const resize = (hx: number, hy: number) => (dx: number, dy: number) => {
    const next = { ...crop }
    if (hx > 0) next.w = clamp(crop.w + dx, least, full.w - crop.x)
    if (hy > 0) next.h = clamp(crop.h + dy, least, full.h - crop.y)
    if (hx < 0) {
      next.x = clamp(crop.x + dx, 0, crop.x + crop.w - least)
      next.w = crop.x + crop.w - next.x
    }
    if (hy < 0) {
      next.y = clamp(crop.y + dy, 0, crop.y + crop.h - least)
      next.h = crop.y + crop.h - next.y
    }
    return next
  }
  return (
    <div className="absolute inset-0 overflow-clip [overflow-clip-margin:12px]">
      <div
        role="group"
        tabIndex={0}
        aria-label="Crop area. Use the arrow keys to move it."
        className="absolute cursor-move touch-none shadow-[0_0_0_9999px_rgba(0,0,0,.6)] outline-none focus-visible:outline-2 focus-visible:outline-primary"
        style={{
          left: crop.x * scale,
          top: crop.y * scale,
          width: crop.w * scale,
          height: crop.h * scale,
        }}
        onPointerDown={start(move)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 1
          const by = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
          }[e.key]
          if (!by) return
          e.preventDefault()
          e.stopPropagation()
          onChange(move(by[0] / scale, by[1] / scale), true)
        }}
      >
        {HANDLES.map(([x, y]) => (
          <span
            key={`${x}${y}`}
            className={dot}
            style={{
              left: `${(x + 1) * 50}%`,
              top: `${(y + 1) * 50}%`,
              cursor: resizeCursor(x, y),
            }}
            onPointerDown={start(resize(x, y))}
          />
        ))}
      </div>
    </div>
  )
}

/** Square 48px sample of a filter. */
function FilterSwatch({
  image,
  rotation,
  filter,
}: {
  image: HTMLImageElement
  rotation: number
  filter: MediaFilter
}) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  React.useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext("2d")!
    const side = Math.min(image.naturalWidth, image.naturalHeight)
    ctx.setTransform(1, 0, 0, 1, 48, 48)
    ctx.rotate(rad(rotation))
    ctx.drawImage(
      image,
      (image.naturalWidth - side) / 2,
      (image.naturalHeight - side) / 2,
      side,
      side,
      -48,
      -48,
      96,
      96
    )
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    applyFilter(c, filter)
  }, [image, rotation, filter])
  return (
    <canvas ref={ref} width={96} height={96} aria-hidden className="size-12" />
  )
}

export {
  MediaEditorCanvas,
  FilterSwatch,
  exportMedia,
  useImage,
  hasEdits,
  rotateEdits,
  sizeOf,
  layerId,
  NO_EDITS,
  STANDARD_SIZE,
  COLORS as MEDIA_COLORS,
  THICKNESSES as MEDIA_THICKNESSES,
  FONTS as MEDIA_FONTS,
  FILTERS as MEDIA_FILTERS,
}
