/* eslint-disable @typescript-eslint/no-require-imports -- standalone CommonJS script */
const { build } = require("./order.cjs")
const o = build(process.env.SORT === "cp" ? false : "utf16")
const comp = ["2640", "2642", "2695"],
  SARK = "1F1E8-1F1F6"
const main = o.filter((x) => x.v < 15 && !comp.includes(x.h))
const v15 = o.filter((x) => x.v === 15)
const v151 = o.filter((x) => x.v === 15.1)
const sark = require("./emojibase-data.json").find((e) => e.hexcode === SARK)
const runnersEnd = v151.findIndex((x) => x.h.startsWith("1F426"))
const v151s = [
  ...v151.slice(0, runnersEnd),
  { h: SARK, e: sark.emoji },
  ...v151.slice(runnersEnd),
]
const v16 = o.filter((x) => x.v === 16 && x.h !== SARK)
const X = { h: null }
const seq = [...main, X, X, ...v15, ...v151s, ...v16, X, X, X]
const map = {}
seq.forEach((x, i) => {
  if (!x.h) return
  const sheet = Math.floor(i / 25),
    j = i % 25,
    cols = sheet === 151 ? 4 : 5
  map[
    x.h
      .split("-")
      .filter((c) => c !== "FE0F")
      .join("-")
      .toLowerCase()
  ] = [sheet, j % cols, Math.floor(j / cols)]
})
module.exports = { seq, map }
if (require.main === module) {
  console.log("cells", seq.length, "entries", Object.keys(map).length)
  const at = (e) => {
    const i = seq.findIndex((x) => x.e === e)
    return Math.floor(i / 25) + ":" + (i % 25)
  }
  const atH = (h) => {
    const k = h.toLowerCase()
    const v = map[k]
    return v ? v.join(",") : "-"
  }
  console.log(
    "☝🏻",
    atH("261d-1f3fb"),
    "☝",
    atH("261d"),
    "🖐🏿",
    atH("1f590-1f3ff"),
    "🖐",
    atH("1f590")
  )
  for (const e of [
    "↪️",
    "🎆",
    "🛢️",
    "🟠",
    "🫶🏿",
    "🐦‍⬛",
    "⛓️‍💥",
    "🐦‍🔥",
    "🪉",
    "🫩",
    "😀",
    "👍",
    "❤️",
    "🇧🇷",
  ])
    console.log(e, at(e))
}
