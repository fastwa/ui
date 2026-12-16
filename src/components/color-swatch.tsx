"use client"

import * as React from "react"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"

/** Any hex / rgb() / rgba() token as lowercase hex, with an alpha byte only when needed. */
function toHex(value: string) {
  const rgb = value.match(/^rgba?\(([^)]+)\)$/i)
  if (!rgb) return value.toLowerCase()
  const [r, g, b, a = 1] = rgb[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number)
  const byte = (n: number) => Math.round(n).toString(16).padStart(2, "0")
  return `#${byte(r)}${byte(g)}${byte(b)}${a < 1 ? byte(a * 255) : ""}`
}

/** Colour circle and its hex code; clicking copies the code. */
export function ColorSwatch({
  value,
  label,
}: {
  value: string
  label: string
}) {
  const hex = toHex(value)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      aria-label={`Copy ${label}: ${hex}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(hex)
          setCopied(true)
        } catch {
          // No clipboard access (e.g. plain HTTP over the network): nothing to confirm.
        }
      }}
      className="group/swatch -mx-2 flex cursor-pointer items-center gap-2 rounded-full px-2 py-1 outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring"
    >
      {/* One element: the colour is painted over the transparency checkerboard, so both share the circle. */}
      <span
        aria-hidden
        className="size-5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--border)]"
        style={{
          backgroundImage: `linear-gradient(${hex}, ${hex}), repeating-conic-gradient(#ccc 0 25%, #fff 0 50%)`,
          backgroundSize: "100% 100%, 8px 8px",
        }}
      />
      <code className="font-mono text-xs">{hex}</code>
      {copied ? (
        <IcCheck aria-hidden className="size-3.5 text-primary" />
      ) : (
        <IcContentCopy
          aria-hidden
          className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover/swatch:opacity-100 group-focus-visible/swatch:opacity-100"
        />
      )}
      <span role="status" className="sr-only">
        {copied && "Copied"}
      </span>
    </button>
  )
}
