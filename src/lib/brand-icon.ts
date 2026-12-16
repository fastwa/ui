import fs from "node:fs"
import path from "node:path"

/** The Fastwa mark as a data URL, for the images rendered with next/og. */
export const brandIcon = `data:image/png;base64,${fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), "src/app/icon.png")).toString("base64")}`
