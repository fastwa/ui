import fs from "node:fs"
import path from "node:path"
import { ImageResponse } from "next/og"

import { BIRD_PATH, BRAND_COLOR } from "@/lib/brand"
import { OG, ogArt } from "@/lib/og-art"
import { imagePath, pages, SITE_NAME } from "@/lib/pages"
import { blocks, components, tokenCount } from "@/lib/registry"
import * as icons from "@/registry/fastwa/lib/icons"

const byImage = new Map(pages.map((p) => [imagePath(p.path), p]))

export function generateStaticParams() {
  return [...byImage.keys()].map((image) => ({
    slug: image.split("/").slice(2),
  }))
}

/** Read synchronously: waiting for a file would make Next.js render the images on request instead of in the build. */
const font = (file: string) =>
  fs.readFileSync(
    path.join(/*turbopackIgnore: true*/ process.cwd(), "src/assets/fonts", file)
  )

const svgUrl = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`

const FACTS_WIDTH = 409
const LINE = "1px solid rgba(255, 255, 255, 0.28)"
const MONO = { fontFamily: "Geist Mono" }

function Logo({ height }: { height: number }) {
  const width = Math.round((height * 384) / 175)
  return (
    <div tw="flex items-center text-white" style={{ fontSize: height * 0.94 }}>
      <svg width={width} height={height} viewBox="0 100 384 175">
        <path d={BIRD_PATH} fill={BRAND_COLOR} />
      </svg>
      <div
        tw="flex"
        style={{ marginLeft: height * 0.45, letterSpacing: height * -0.03 }}
      >
        {SITE_NAME}
      </div>
    </div>
  )
}

/** Title block of the drawing, with what the registry has at build time. */
function Facts(props: { style: React.CSSProperties }) {
  const rows = [
    ["Blocks", blocks.length],
    ["Icons", Object.keys(icons).length],
    ["Tokens", tokenCount],
    ["Themes", 2],
  ]
  const label = { ...MONO, fontSize: 12, color: "#8d9191" }
  return (
    <div
      tw="absolute flex text-white"
      style={{
        ...MONO,
        width: FACTS_WIDTH,
        background: "#0b0c0c",
        ...props.style,
      }}
    >
      <div tw="flex flex-col" style={{ width: 240 }}>
        <div
          tw="flex items-center justify-between px-3"
          style={{ height: 30, borderBottom: LINE, fontSize: 15 }}
        >
          <span style={label}>Title</span>
          {SITE_NAME}
        </div>
        <div tw="flex flex-1 flex-col justify-center px-3">
          {rows.map(([name, value]) => (
            <div
              key={name}
              tw="flex justify-between"
              style={{ fontSize: 13, lineHeight: "21px" }}
            >
              <span style={{ ...label, lineHeight: "21px" }}>{name}</span>
              {value}
            </div>
          ))}
        </div>
      </div>
      <div tw="flex flex-col" style={{ width: 168, borderLeft: LINE }}>
        <div
          tw="flex items-center justify-between px-3"
          style={{ height: 30, borderBottom: LINE, fontSize: 15 }}
        >
          <span style={label}>License</span>
          MIT
        </div>
        <div tw="flex flex-1 flex-col px-3 pt-2">
          <span style={label}>Components</span>
          <div
            tw="flex flex-1 items-center justify-end"
            style={{ fontSize: 72 }}
          >
            {components.length - 1}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Link preview of every page, one PNG per entry of `pages`, rendered at build
 * time. The home page is the drawing alone; the others add section, title and
 * description under it.
 */
export async function GET(
  _: Request,
  { params }: RouteContext<"/og/[...slug]">
) {
  const page = byImage.get(`/og/${(await params).slug.join("/")}`)
  if (!page) return new Response("Not found", { status: 404 })
  const home = page.path === "/"

  return new ImageResponse(
    <div
      tw="flex h-full w-full"
      style={{ fontFamily: "Geist", background: "#0b0c0c" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={svgUrl(ogArt(home))}
        width={OG.width}
        height={OG.height}
        alt=""
        tw="absolute"
      />
      {home ? (
        <>
          <Facts
            style={{
              top: OG.top,
              left: OG.right - FACTS_WIDTH,
              height: 134,
              borderLeft: LINE,
              borderBottom: LINE,
            }}
          />
          <div tw="absolute flex" style={{ left: 64, bottom: 64 }}>
            <Logo height={60} />
          </div>
        </>
      ) : (
        <>
          <div
            tw="absolute flex justify-end"
            style={{ top: 54, left: 64, width: OG.right - 64 - 24 }}
          >
            <Logo height={34} />
          </div>
          <Facts
            style={{
              top: 260,
              left: OG.right - FACTS_WIDTH,
              height: 134,
              borderLeft: LINE,
              borderTop: LINE,
            }}
          />
          <div
            tw="absolute flex flex-col"
            style={{ left: 64, top: 426, width: 1072 }}
          >
            <div
              tw="flex"
              style={{
                ...MONO,
                height: 20,
                fontSize: 20,
                lineHeight: "20px",
                letterSpacing: 2,
                color: "#9ca0a0",
              }}
            >
              {(page.section ?? SITE_NAME).toUpperCase()}
            </div>
            <div
              tw="text-white"
              style={{
                display: "block",
                lineClamp: 1,
                marginTop: 16,
                fontSize: 60,
                lineHeight: "68px",
              }}
            >
              {page.title}
            </div>
            <div
              style={{
                display: "block",
                lineClamp: 1,
                marginTop: 8,
                fontSize: 24,
                lineHeight: "40px",
                color: "#9ca0a0",
              }}
            >
              {page.description}
            </div>
          </div>
        </>
      )}
    </div>,
    {
      width: OG.width,
      height: OG.height,
      fonts: [
        { name: "Geist", data: font("Geist-Regular.ttf") },
        { name: "Geist Mono", data: font("GeistMono-Regular.ttf") },
      ],
    }
  )
}
