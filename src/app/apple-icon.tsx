import { ImageResponse } from "next/og"

import { brandIcon } from "@/lib/brand-icon"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** iOS paints transparent icons black, so the mark gets a white tile. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
      }}
    >
      <img src={brandIcon} width={140} height={140} alt="" />
    </div>,
    size
  )
}
