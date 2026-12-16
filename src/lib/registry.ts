import fs from "node:fs"
import path from "node:path"

import registry from "../../public/r/registry.json"
import theme from "../../scripts/registry/theme.json"
import { getDoc } from "./content"

export type RegistryFile = { path: string; type: string; target?: string }
export type RegistryItem = {
  name: string
  type: string
  title?: string
  description?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: RegistryFile[]
}
export type NavItem = { title: string; href: string }
export type NavSection = { title: string; items: NavItem[] }

export const NAMESPACE = "@fastwa"
/** Where the site is published: canonical links, sitemap and link previews. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ui.fastwa.org"
).replace(/\/$/, "")
export const REGISTRY_URL = (
  process.env.NEXT_PUBLIC_REGISTRY_URL ??
  (process.env.NODE_ENV === "production" ? SITE_URL : "http://localhost:3000")
).replace(/\/$/, "")

const items = registry.items as RegistryItem[]

export const getItem = (name: string) => items.find((i) => i.name === name)
/** Items with a page. The icon sets share the one of `icons`. */
export const components = items.filter(
  (i) => i.type === "registry:ui" || i.name === "icons"
)
/** Page of an item that comes along with another. */
export const pageOf = (item: RegistryItem) =>
  components.includes(item) ? `/docs/components/${item.name}` : "/docs/theming"
export const blocks = items.filter((i) => i.type === "registry:block")

const GROUPS: [string, string[]][] = [
  [
    "Primitives",
    [
      "icons",
      "button",
      "avatar",
      "badge",
      "chip",
      "input",
      "search-input",
      "checkbox",
      "switch",
      "radio-group",
      "slider",
      "tabs",
      "progress",
      "spinner",
      "kbd",
      "list",
      "action-tile",
      "date-picker",
    ],
  ],
  [
    "Overlays",
    [
      "tooltip",
      "popover",
      "dialog",
      "dropdown-menu",
      "context-menu",
      "toast",
      "alert",
      "side-panel",
      "shortcuts-dialog",
      "empty-state",
      "app-screens",
      "link-device",
    ],
  ],
  [
    "Conversation",
    [
      "nav-bar",
      "chat-list",
      "chat-header",
      "conversation-panel",
      "message-bubble",
      "message-status",
      "message-notification",
      "typing-indicator",
      "composer",
      "reply-preview",
      "scroll-to-bottom",
      "attach-menu",
      "chat-extras",
      "chat-search-drawer",
      "message-info-drawer",
      "chat-theme",
    ],
  ],
  [
    "Interactive & business",
    ["interactive-message", "flow", "commerce", "ai-message"],
  ],
  [
    "Messages & media",
    [
      "message-attachments",
      "message-media",
      "music-message",
      "pdf-viewer",
      "camera-capture",
      "voice-message",
      "audio-composer",
      "media-viewer",
      "media-composer",
      "poll-composer",
      "contact-picker",
    ],
  ],
  [
    "Expressions",
    [
      "emoji",
      "emoji-picker",
      "reaction-picker",
      "sticker-picker",
      "gif-picker",
      "expression-picker",
    ],
  ],
  ["Calls, status & channels", ["call", "dialpad", "status", "channel"]],
]

const grouped = new Set(GROUPS.flatMap(([, names]) => names))

export const componentGroups = [
  ...GROUPS.map(([title, names]) => ({
    title,
    items: components
      .filter((c) => names.includes(c.name))
      .sort((a, b) => names.indexOf(a.name) - names.indexOf(b.name)),
  })),
  { title: "Other", items: components.filter((c) => !grouped.has(c.name)) },
].filter((g) => g.items.length)

/** Pages of the first group in the sidebar, in order. */
const GETTING_STARTED = [
  "",
  "installation",
  "theming",
  "state",
  "emoji",
  "illustrations",
]

export const docsNav: NavSection[] = [
  {
    title: "Getting Started",
    items: GETTING_STARTED.map((slug) => ({
      title: getDoc(slug)!.title,
      href: slug ? `/docs/${slug}` : "/docs",
    })),
  },
  ...componentGroups.map((g) => ({
    title: g.title,
    items: g.items.map((i) => ({
      title: i.title ?? i.name,
      href: `/docs/components/${i.name}`,
    })),
  })),
]

export const flatNav = docsNav.flatMap((s) => s.items)

export const readSource = (file: string) =>
  fs.readFileSync(
    path.join(/*turbopackIgnore: true*/ process.cwd(), file),
    "utf8"
  )

export const toProjectImports = (code: string) =>
  code
    .replaceAll("@/registry/fastwa/ui/", "@/components/ui/")
    .replaceAll("@/registry/fastwa/blocks/", "@/components/")
    .replaceAll("@/registry/fastwa/lib/", "@/lib/")

export function installTarget(item: RegistryItem, file: RegistryFile) {
  if (file.target) return file.target
  const base = path.basename(file.path)
  if (item.type === "registry:lib") return `lib/${base}`
  return item.type === "registry:block"
    ? `components/${item.name}/${base}`
    : `components/ui/${base}`
}

/** What `components.json` needs to find the registry. */
export const registryConfig = JSON.stringify(
  {
    $schema: "https://ui.shadcn.com/schema.json",
    registries: { [NAMESPACE]: `${REGISTRY_URL}/r/{name}.json` },
  },
  null,
  2
)

/** Registry items installed along with `name`. */
export const dependenciesOf = (name: string) =>
  (getItem(name)?.registryDependencies ?? [])
    .map((d) => getItem(d.replace(`${NAMESPACE}/`, "")))
    .filter((d) => d !== undefined)

const light = theme.light as Record<string, string>
const dark = theme.dark as Record<string, string>
const colors = (match: (key: string) => boolean) => ({
  head: ["Variable", "Light", "Dark"],
  rows: Object.keys(light)
    .filter(match)
    .map((k) => [`--${k}`, light[k], dark[k] ?? ""]),
})

/** Variables that the theme defines in each mode. */
export const tokenCount = Object.keys(light).length

/** Tables of the Theming page. */
export const tokenGroups = {
  shadcn: colors((k) => !k.startsWith("wa-") && k !== "radius"),
  surfaces: colors(
    (k) => k.startsWith("wa-") && !/^wa-(bubble|avatar|chat)/.test(k)
  ),
  conversation: colors((k) => /^wa-(bubble|chat)/.test(k)),
  avatars: colors((k) => k.startsWith("wa-avatar")),
  motion: {
    head: ["Token", "Value"],
    rows: Object.entries(theme.theme as Record<string, string>)
      .filter(([k]) => /^(shadow|ease)/.test(k))
      .map(([k, v]) => [`--${k}`, v]),
  },
}
