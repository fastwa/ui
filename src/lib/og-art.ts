/**
 * Drawing behind the link previews: chat bubbles as an isometric blueprint, over
 * the guides of the layout. It is an SVG string, so there is no image to keep.
 */
type Point = [x: number, y: number]

export const OG = { width: 1200, height: 630, left: 32, right: 1168, top: 32 }

const BACKGROUND = "#0b0c0c"
const COS = Math.cos(Math.PI / 6)
const n = (value: number) => Math.round(value * 10) / 10
const path = (points: Point[]) =>
  `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z`

/** Corner from one angle to another, in degrees. */
const arc = (cx: number, cy: number, r: number, from: number, to: number) =>
  Array.from({ length: 13 }, (_, i): Point => {
    const angle = ((from + ((to - from) * i) / 12) * Math.PI) / 180
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]
  })

/** Bubble with its tail on the first corner (incoming) or the second (outgoing). */
function bubble(
  x: number,
  y: number,
  w: number,
  h: number,
  tail: "in" | "out"
) {
  const r = 0.42
  return [
    ...(tail === "in"
      ? ([
          [x - 0.5, y],
          [x + r, y],
        ] as Point[])
      : arc(x + r, y + r, r, 180, 270)),
    ...(tail === "out"
      ? ([
          [x + w - r, y],
          [x + w + 0.5, y],
          [x + w, y + 0.5],
        ] as Point[])
      : arc(x + w - r, y + r, r, 270, 360)),
    ...arc(x + w - r, y + h - r, r, 0, 90),
    ...arc(x + r, y + h - r, r, 90, 180),
    ...(tail === "in" ? ([[x, y + 0.5]] as Point[]) : []),
  ]
}

const circle = (x: number, y: number, r: number) => [
  ...arc(x, y, r, 0, 180),
  ...arc(x, y, r, 180, 360).slice(1, -1),
]

export function ogArt(home: boolean) {
  const scale = home ? 68 : 52
  const [ox, oy] = home ? [500, 142] : [408, 106]
  const project = ([x, y]: Point, z = 0): Point => [
    ox + (x - y) * COS * scale,
    oy + ((x + y) / 2 - z) * scale,
  ]

  /** A flat shape raised from `z` by `height`: sides first, then the hatched top. */
  const solid = (shape: Point[], height: number, z = 0, hatch = true) => {
    const bottom = shape.map((p) => project(p, z))
    const top = shape.map((p) => project(p, z + height))
    const sides = top.map((a, i) => {
      const j = (i + 1) % top.length
      return path([a, top[j], bottom[j], bottom[i]])
    })
    const edge = (pick: (a: number, b: number) => boolean) =>
      top.reduce((best, p, i) => (pick(p[0], top[best][0]) ? i : best), 0)
    const verticals = [edge((a, b) => a < b), edge((a, b) => a > b)]
      .map((i) => `M${n(top[i][0])} ${n(top[i][1])}V${n(bottom[i][1])}`)
      .join("")
    return [
      `<path d="${path(bottom)}" fill="${BACKGROUND}" stroke="#8d9191" stroke-width="2"/>`,
      ...sides.map((d) => `<path d="${d}" fill="${BACKGROUND}"/>`),
      `<path d="${verticals}" stroke="#8d9191"/>`,
      `<path d="${path(top)}" fill="${BACKGROUND}" stroke="#b4b8b8"/>`,
      hatch && `<path d="${path(top)}" fill="url(#hatch)"/>`,
    ].join("")
  }

  // Guides of the drawing: lines through the floor, with a cross where they meet.
  const floor = [-4, -1, 2, 5, 8, 11]
  const lines = floor.flatMap((v) => [
    [project([v, -14]), project([v, 22])],
    [project([-14, v]), project([22, v])],
  ])
  const crosses = floor.flatMap((x) => floor.map((y) => project([x, y])))
  const bottom = home ? 598 : 394

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG.width}" height="${OG.height}" viewBox="0 0 ${OG.width} ${OG.height}" fill="none">
<defs>
<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 0V9" stroke="#8d9191" stroke-width="1.4"/></pattern>
<clipPath id="area"><rect x="${OG.left}" y="${OG.top}" width="${OG.right - OG.left}" height="${bottom - OG.top}"/></clipPath>
</defs>
<rect width="${OG.width}" height="${OG.height}" fill="${BACKGROUND}"/>
<g clip-path="url(#area)">
<path d="${lines.map(([a, b]) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`).join("")}" stroke="#fff" stroke-opacity=".2" stroke-dasharray="2 3"/>
<path d="${crosses.map(([x, y]) => `M${n(x - 5)} ${n(y - 3)}l10 6m0 -6l-10 6`).join("")}" stroke="#fff" stroke-opacity=".75"/>
${solid(bubble(-0.4, 0, 4.2, 1.7, "in"), 0.75)}
${solid(bubble(1.6, 2.7, 4.2, 1.7, "out"), 0.75)}
${solid(bubble(-0.4, 5.4, 2.9, 1.5, "in"), 0.75, 0, false)}
${[0.45, 1.15, 1.85].map((x) => solid(circle(x + 0.1, 6.15, 0.26), 0.22, 0.75)).join("")}
</g>
<path d="M0 ${OG.top}H${OG.width}M0 598H${OG.width}M${OG.left} 0V${OG.height}M${OG.right} 0V${OG.height}${home ? "" : "M0 394H1200"}" stroke="#fff" stroke-opacity=".28" stroke-dasharray="2 3"/>
</svg>`
}
