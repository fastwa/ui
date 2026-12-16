/* eslint-disable @typescript-eslint/no-require-imports -- standalone CommonJS script */
const d = require("./emojibase-data.json")
const all = []
for (const e of d) {
  if (e.version === 0) continue
  all.push({ h: e.hexcode, v: e.version, e: e.emoji, label: e.label })
  for (const s of e.skins || [])
    all.push({
      h: s.hexcode,
      v: s.version ?? e.version,
      e: s.emoji,
      label: s.label,
    })
}
const key = (h, strip) =>
  h
    .split("-")
    .filter((x) => !strip || x !== "FE0F")
    .map((x) => parseInt(x, 16))
const cmpCp = (strip) => (a, b) => {
  const x = key(a.h, strip),
    y = key(b.h, strip)
  for (let i = 0; i < Math.min(x.length, y.length); i++)
    if (x[i] !== y[i]) return x[i] - y[i]
  return x.length - y.length
}
const fq = (e) => e.replace(/(\p{Emoji_Presentation})\uFE0F/gu, "$1")
const cmp = (strip) =>
  strip === "utf16"
    ? (a, b) => {
        const x = fq(a.e),
          y = fq(b.e)
        return x < y ? -1 : x > y ? 1 : 0
      }
    : cmpCp(strip)
function build(strip) {
  const sark = (x) => x.h === "1F1E8-1F1F6"
  const main = all.filter((x) => x.v <= 15 && !sark(x)).sort(cmp(strip))
  const v151 = all.filter((x) => x.v === 15.1).sort(cmp(strip))
  const v16 = all.filter((x) => x.v === 16 && !sark(x)).sort(cmp(strip))
  return [...main, ...v151, ...v16]
}
module.exports = { build }
if (require.main === module) {
  for (const strip of [false, true]) {
    const o = build(strip)
    const at = (h) => {
      const i = o.findIndex((x) => x.h === h)
      return i < 0 ? "-" : `${Math.floor(i / 25)}:${i % 25}`
    }
    console.log(
      "strip",
      strip,
      "len",
      o.length,
      "↪",
      at("21AA"),
      "🎆",
      at("1F386"),
      "🛢",
      at("1F6E2"),
      "☝",
      at("261D"),
      "🟠",
      at("1F7E0"),
      "💏",
      at("1F48F")
    )
  }
}
