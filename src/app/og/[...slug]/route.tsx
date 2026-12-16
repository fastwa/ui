import { ImageResponse } from "next/og"

import { brandIcon } from "@/lib/brand-icon"
import { imagePath, pages, SITE_NAME } from "@/lib/pages"

const byImage = new Map(pages.map((p) => [imagePath(p.path), p]))

export function generateStaticParams() {
  return [...byImage.keys()].map((image) => ({
    slug: image.split("/").slice(2),
  }))
}

const clamp = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max).replace(/\W+\w*$/, "")}…`

/** Link preview of every page, one PNG per entry of `pages`, rendered at build time. */
export async function GET(
  _: Request,
  { params }: RouteContext<"/og/[...slug]">
) {
  const page = byImage.get(`/og/${(await params).slug.join("/")}`)
  if (!page) return new Response("Not found", { status: 404 })
  const home = page.path === "/"
  const bubble = { display: "flex", borderRadius: 22, height: 54 }
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#161717",
        padding: 64,
        color: "#fafafa",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 36,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brandIcon} width={88} height={88} alt="" />
          {SITE_NAME}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            width: 360,
          }}
        >
          <div
            style={{
              ...bubble,
              width: 250,
              background: "#242626",
              borderTopLeftRadius: 4,
            }}
          />
          <div
            style={{
              ...bubble,
              width: 300,
              background: "#144d37",
              borderTopRightRadius: 4,
              alignSelf: "flex-end",
            }}
          />
          <div
            style={{
              ...bubble,
              width: 190,
              background: "#21c063",
              borderTopRightRadius: 4,
              alignSelf: "flex-end",
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          borderTop: "1px solid #2e3030",
          paddingTop: 36,
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#21c063" }}>
          {home ? "shadcn registry" : (page.section ?? "Fastwa UI")}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {home ? "Messaging components" : page.title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#a3a5a5",
          }}
        >
          {home
            ? page.description.split(". ")[0] + "."
            : clamp(page.description, 130)}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}
