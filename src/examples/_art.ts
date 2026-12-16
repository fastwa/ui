/** Inline placeholder pictures, so the examples need no network. */
export const art = (color: string, w = 320, h = 200) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${color}"/><circle cx="${w * 0.3}" cy="${h * 0.35}" r="${h * 0.12}" fill="#fff" opacity=".5"/><path d="M0 ${h} L${w * 0.35} ${h * 0.55} L${w * 0.6} ${h * 0.8} L${w * 0.75} ${h * 0.65} L${w} ${h}Z" fill="#fff" opacity=".35"/></svg>`
  )}`
