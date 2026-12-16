// [name, light, dark]
const T = [
  // shadcn base
  ["background", "#ffffff", "#161717"],
  ["foreground", "#0a0a0a", "#fafafa"],
  ["card", "#ffffff", "#1d1f1f"],
  ["card-foreground", "#0a0a0a", "#fafafa"],
  ["popover", "#ffffff", "#1d1f1f"],
  ["popover-foreground", "#0a0a0a", "#fafafa"],
  ["primary", "#1daa61", "#21c063"],
  ["primary-foreground", "#ffffff", "#0a0a0a"],
  ["secondary", "#f7f5f3", "#242626"],
  ["secondary-foreground", "#0a0a0a", "#fafafa"],
  ["muted", "#f7f5f3", "#242626"],
  ["muted-foreground", "rgba(0, 0, 0, 0.6)", "rgba(255, 255, 255, 0.6)"],
  ["accent", "rgba(194, 189, 184, 0.15)", "rgba(255, 255, 255, 0.1)"],
  ["accent-foreground", "#0a0a0a", "#fafafa"],
  ["destructive", "#ea0038", "#fb5061"],
  ["border", "rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)"],
  ["input", "rgba(0, 0, 0, 0.2)", "rgba(255, 255, 255, 0.1)"],
  ["ring", "#1daa61", "#21c063"],
  ["sidebar", "#f7f5f3", "#1d1f1f"],
  ["sidebar-foreground", "#0a0a0a", "#fafafa"],
  ["sidebar-primary", "#1daa61", "#21c063"],
  ["sidebar-primary-foreground", "#ffffff", "#0a0a0a"],
  ["sidebar-accent", "rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)"],
  ["sidebar-accent-foreground", "#0a0a0a", "#fafafa"],
  ["sidebar-border", "rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)"],
  ["sidebar-ring", "#1daa61", "#21c063"],
  // WDS extended tokens
  ["wa-accent-deemphasized", "#d9fdd3", "#103529"],
  ["wa-accent-emphasized", "#15603e", "#d9fdd3"],
  ["wa-action", "#0a0a0a", "#fafafa"],
  ["wa-action-emphasized", "#1b8755", "#21c063"],
  ["wa-link", "#1b8755", "#21c063"],
  ["wa-read", "#007bfc", "#53bdeb"],
  ["wa-disabled", "#bdbdbd", "#424445"],
  ["wa-inverse", "#242626", "#eeeeee"],
  ["wa-inverse-foreground", "#ffffff", "#0a0a0a"],
  ["wa-highlight", "rgba(194, 189, 184, 0.15)", "rgba(255, 255, 255, 0.1)"],
  ["wa-pressed", "rgba(0, 0, 0, 0.2)", "rgba(255, 255, 255, 0.2)"],
  ["wa-wash", "#f7f5f3", "#161717"],
  ["wa-elevated-emphasized", "#f7f5f3", "#242626"],
  ["wa-outline", "#959393", "#757778"],
  ["wa-dimmer", "rgba(0, 0, 0, 0.32)", "rgba(0, 0, 0, 0.32)"],
  ["wa-active-row", "rgba(194, 189, 184, 0.15)", "rgba(255, 255, 255, 0.1)"],
  ["wa-filter-selected", "#d9fdd3", "#103529"],
  ["wa-badge-muted", "rgba(0, 0, 0, 0.05)", "rgba(255, 255, 255, 0.1)"],
  ["wa-badge-muted-dot", "rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)"],
  ["wa-nav-bar", "#f7f5f3", "#1d1f1f"],
  ["wa-surface-emphasized", "#f7f5f3", "#1d1f1f"],
  ["wa-negative-deemphasized", "#fde8eb", "#321622"],
  ["wa-negative-emphasized", "#b80531", "#fa99a4"],
  ["wa-positive", "#1daa61", "#71eb85"],
  ["wa-positive-deemphasized", "#e7fce3", "#103529"],
  ["wa-warning", "#ffb938", "#ffd279"],
  ["wa-warning-deemphasized", "#fff7e5", "#362c1f"],
  ["wa-verified", "#0085f4", "#0085f4"],
  ["wa-activity", "#25d366", "#25d366"],
  ["wa-status-seen", "#c2bdb8", "#757778"],
  ["wa-typing", "#667781", "#8696a0"],
  ["wa-chat-wallpaper", "#f5f1eb", "#161717"],
  ["wa-chat-doodle", "#eae0d3", "rgba(255, 255, 255, 0.1)"],
  ["wa-composer", "#ffffff", "#242626"],
  ["wa-tray", "#f7f5f3", "#161717"],
  ["wa-bubble-incoming", "#ffffff", "#242626"],
  ["wa-bubble-outgoing", "#d9fdd3", "#144d37"],
  ["wa-bubble-system", "rgba(255, 255, 255, 0.9)", "#1d1f1f"],
  ["wa-bubble-e2e", "#fff0d4", "#1d1f1f"],
  ["wa-bubble-business", "rgba(213, 253, 237, 0.95)", "#182229"],
  ["wa-bubble-business-foreground", "rgba(17, 27, 33, 0.96)", "#55fad9"],
  ["wa-bubble-managed", "#cbf2ee", "#182229"],
  ["wa-bubble-managed-foreground", "#54656f", "#42c7b8"],
  ["wa-bubble-meta", "rgba(0, 0, 0, 0.6)", "rgba(255, 255, 255, 0.6)"],
  ["wa-bubble-overlay", "rgba(194, 189, 184, 0.15)", "rgba(0, 0, 0, 0.2)"],
  [
    "wa-bubble-state-incoming",
    "rgba(194, 189, 184, 0.15)",
    "rgba(255, 255, 255, 0.08)",
  ],
  [
    "wa-bubble-state-outgoing",
    "rgba(29, 170, 97, 0.12)",
    "rgba(255, 255, 255, 0.08)",
  ],
]
const pal = {
  brown: ["#f4ded1", "#855538", "#35271e", "#dba685"],
  cobalt: ["#d2e8fe", "#0063cb", "#092642", "#53a6fd"],
  gray: ["#eeeeee", "#757778", "#242626", "#bdbdbd"],
  green: ["#d9fdd3", "#1b8755", "#103529", "#25d366"],
  orange: ["#fee2d8", "#c4532d", "#35221e", "#fc9775"],
  pink: ["#ffdae7", "#d42a66", "#36192a", "#ff72a1"],
  purple: ["#e8e0ff", "#5e47de", "#242447", "#a791ff"],
  red: ["#fbd8dc", "#b80531", "#321622", "#fb5061"],
  "sky-blue": ["#caecfa", "#027eb5", "#092c3d", "#53bdeb"],
  teal: ["#cbf2ee", "#028377", "#092d2f", "#42c7b8"],
  yellow: ["#fff0d4", "#9d6c2c", "#362c1f", "#ffd279"],
}
for (const [k, [ls, lc, ds, dc]] of Object.entries(pal)) {
  T.push([`wa-avatar-${k}`, ls, ds])
  T.push([`wa-avatar-${k}-foreground`, lc, dc])
}
const light = {},
  dark = {}
for (const [n, l, d] of T) {
  light[n] = l
  dark[n] = d
}
light.radius = "0.75rem"
const theme = {
  "font-sans":
    '"Segoe UI", "Helvetica Neue", Helvetica, "Lucida Grande", Arial, Ubuntu, Cantarell, "Fira Sans", sans-serif',
  "shadow-wa-bubble": "0 1px 0.5px rgba(11, 20, 26, 0.13)",
  "shadow-wa-menu": "0 12px 16px -4px rgba(10, 10, 10, 0.1)",
  "shadow-wa-dialog":
    "0 17px 50px rgba(11, 20, 26, 0.19), 0 12px 15px rgba(11, 20, 26, 0.24)",
  "shadow-wa-tooltip": "0 0 20px rgba(0, 0, 0, 0.2), 0 1px rgba(0, 0, 0, 0.04)",
  "shadow-wa-floating":
    "0px 8px 20px 0px rgba(0, 0, 0, 0.2), 0px 2px 4px 0px rgba(0, 0, 0, 0.1)",
  "shadow-wa-toast": "0 10px 26px rgba(0, 0, 0, 0.2)",
  "ease-wa-emphasized": "cubic-bezier(0.1, 0.82, 0.25, 1)",
  "ease-wa-standard": "cubic-bezier(0.4, 0, 0.2, 1)",
  "ease-wa-press": "cubic-bezier(0.2, 0, 0, 1)",
}
import fs from "node:fs"
fs.writeFileSync(
  process.argv[2],
  JSON.stringify({ theme, light, dark }, null, 2)
)
// css
const v = (o) =>
  Object.entries(o)
    .map(([k, x]) => `  --${k}: ${x};`)
    .join("\n")
const colorNames = T.map((t) => t[0])
const css = `:root {\n${v(light)}\n}\n\n.dark {\n${v(dark)}\n}\n\n@theme inline {\n${colorNames.map((n) => `  --color-${n}: var(--${n});`).join("\n")}\n  --radius-sm: calc(var(--radius) - 4px);\n  --radius-md: calc(var(--radius) - 2px);\n  --radius-lg: var(--radius);\n  --radius-xl: calc(var(--radius) + 4px);\n${Object.entries(
  theme
)
  .map(([k, x]) => `  --${k}: ${x};`)
  .join("\n")}\n}\n`
fs.writeFileSync(process.argv[3], css)
