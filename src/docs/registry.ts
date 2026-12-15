import fs from "node:fs"
import path from "node:path"

import registry from "../../registry.json"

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
export const REGISTRY_URL = (process.env.NEXT_PUBLIC_REGISTRY_URL ?? "http://localhost:3000").replace(/\/$/, "")

const items = registry.items as RegistryItem[]

export const getItem = (name: string) => items.find((i) => i.name === name)
export const components = items.filter((i) => i.type === "registry:ui")
export const blocks = items.filter((i) => i.type === "registry:block")

const GROUPS: [string, string[]][] = [
  ["Primitives", ["button", "avatar", "badge", "chip", "input", "search-input", "native-select", "checkbox", "switch", "radio-group", "slider", "tabs", "separator", "progress", "spinner", "kbd", "list", "action-tile", "date-picker", "card"]],
  ["Overlays", ["tooltip", "popover", "dialog", "dropdown-menu", "context-menu", "toast", "alert", "side-panel", "shortcuts-dialog", "empty-state", "app-screens"]],
  ["Conversation", ["nav-rail", "chat-list", "chat-header", "chat-panel", "message-bubble", "message-status", "system-message", "typing-indicator", "composer", "reply-preview", "scroll-to-bottom", "attach-menu", "chat-extras", "chat-search", "message-info", "chat-theme"]],
  ["Messages & media", ["message-attachments", "message-media", "voice-message", "audio-recorder", "media-viewer", "media-composer", "poll-composer", "contact-picker"]],
  ["Expressions", ["emoji", "emoji-picker", "reaction-picker", "sticker-picker", "gif-picker", "expression-panel"]],
  ["Calls, status & channels", ["call", "dialpad", "status", "channel"]],
]

const grouped = new Set(GROUPS.flatMap(([, names]) => names))

export const componentGroups = [
  ...GROUPS.map(([title, names]) => ({
    title,
    items: components.filter((c) => names.includes(c.name)).sort((a, b) => names.indexOf(a.name) - names.indexOf(b.name)),
  })),
  { title: "Other", items: components.filter((c) => !grouped.has(c.name)) },
].filter((g) => g.items.length)

export const docsNav: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Theming", href: "/docs/theming" },
      { title: "Emoji sprites", href: "/docs/emoji" },
      { title: "Illustrations", href: "/docs/illustrations" },
    ],
  },
  ...componentGroups.map((g) => ({
    title: g.title,
    items: g.items.map((i) => ({ title: i.title ?? i.name, href: `/docs/components/${i.name}` })),
  })),
]

export const flatNav = docsNav.flatMap((s) => s.items)

export const readSource = (file: string) => fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8")

export const toProjectImports = (code: string) =>
  code.replaceAll("@/registry/fastwa/ui/", "@/components/ui/").replaceAll("@/registry/fastwa/blocks/", "@/components/")

export function installTarget(item: RegistryItem, file: RegistryFile) {
  if (file.target) return file.target
  const base = path.basename(file.path)
  return item.type === "registry:block" ? `components/${item.name}/${base}` : `components/ui/${base}`
}
