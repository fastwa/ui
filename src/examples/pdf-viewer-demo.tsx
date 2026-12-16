"use client"

import * as React from "react"

import {
  PdfSelectionMenu,
  PdfViewer,
  usePdfViewer,
} from "@/registry/fastwa/ui/pdf-viewer"

const pages = [
  [
    "Service agreement",
    "This agreement starts on January 5 and covers the design and delivery of the project.",
  ],
  [
    "Payment",
    "Invoices are sent on the first business day of the month. Payment is due in 15 days.",
  ],
  [
    "Termination",
    "Either party can end the agreement with 30 days of written notice.",
  ],
]

/** One entry per match. */
const search = (q: string) =>
  pages.flatMap((p, i) =>
    Array.from(
      { length: p.join(" ").toLowerCase().split(q.toLowerCase()).length - 1 },
      () => ({ page: i + 1 })
    )
  )

export default function PdfViewerDemo() {
  const [color, setColor] = React.useState("#ffd279")
  const viewer = usePdfViewer({ pageCount: pages.length, onSearch: search })
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <PdfViewer
        className="h-[520px] w-full rounded-2xl border"
        state={viewer}
        pageSize={{ width: 420, height: 560 }}
        renderPage={(n, scale) => (
          <div
            className="origin-top-left p-10"
            style={{ width: 420, height: 560, transform: `scale(${scale})` }}
          >
            <h3 className="mb-4 text-xl font-semibold">{pages[n - 1][0]}</h3>
            <p className="text-sm leading-6">{pages[n - 1][1]}</p>
          </div>
        )}
      />
      <PdfSelectionMenu
        color={color}
        onColorChange={setColor}
        onCopy={() => {}}
        onAnnotate={() => {}}
        onDelete={() => {}}
      />
    </div>
  )
}
