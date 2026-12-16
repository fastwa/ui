import { absoluteUrl, pages, SITE_DESCRIPTION, SITE_NAME } from "@/lib/pages"
import type { Doc } from "@/lib/content"
import {
  componentGroups,
  dependenciesOf,
  docsNav,
  getItem,
  NAMESPACE,
  readSource,
  registryConfig,
  toProjectImports,
  tokenGroups,
} from "@/lib/registry"

type Attributes = Record<string, string>

const fence = (lang: string, code: string) =>
  `\`\`\`${lang}\n${code.trim()}\n\`\`\``
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows]
    .map((r) => `| ${r.join(" | ")} |`)
    .join("\n")
const bullet = (title: string, path: string, description?: string) =>
  `- [${title}](${absoluteUrl(path)})${description ? `: ${description}` : ""}`

/** Plain Markdown for the components that `src/mdx-components.tsx` makes available. */
const COMPONENTS: Record<string, (attributes: Attributes) => string> = {
  Preview: ({ name }) =>
    fence("tsx", toProjectImports(readSource(`src/examples/${name}-demo.tsx`))),
  Install: ({ name }) => {
    const packages = getItem(name)?.dependencies ?? []
    return [
      fence("bash", `npx shadcn@latest add ${NAMESPACE}/${name}`),
      `Register the \`${NAMESPACE}\` namespace in \`components.json\` first, see [Installation](${absoluteUrl("/docs/installation.md")}).`,
      ...(packages.length
        ? [`npm packages: ${packages.map((p) => `\`${p}\``).join(", ")}.`]
        : []),
    ].join("\n\n")
  },
  Dependencies: ({ name }) => {
    const { items, icons } = dependenciesOf(name)
    return [
      ...items.map((d) =>
        bullet(
          d.title ?? d.name,
          d.type === "registry:ui"
            ? `/docs/components/${d.name}.md`
            : "/docs/theming.md"
        )
      ),
      ...(icons
        ? [
            `- ${icons} ${icons === 1 ? "icon" : "icons"} from [Icons](${absoluteUrl("/docs/components/icons.md")})`,
          ]
        : []),
    ].join("\n")
  },
  ComponentGrid: ({ group }) =>
    (componentGroups.find((g) => g.title === group)?.items ?? [])
      .map((c) =>
        bullet(
          c.title ?? c.name,
          `/docs/components/${c.name}.md`,
          c.description
        )
      )
      .join("\n"),
  TokenTable: ({ group }) => {
    const { head, rows } = tokenGroups[group as keyof typeof tokenGroups]
    return table(
      head,
      rows.map((r) => r.map((cell) => (cell ? `\`${cell}\`` : "—")))
    )
  },
  RegistryConfig: () => fence("json", registryConfig),
  PackageCommand: ({ args, kind }) =>
    fence("bash", `${kind === "add" ? "npm install" : "npx"} ${args}`),
}

const attributesOf = (text: string): Attributes =>
  Object.fromEntries(
    [...text.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]])
  )

/** A docs page as Markdown: no JSX, examples inlined, absolute links. */
export function toMarkdown(doc: Doc) {
  // Code fences are kept as they are; only the text between them is rewritten.
  const body = doc.body
    .split(/(^```[\s\S]*?^```$)/m)
    .map((part, i) => {
      if (i % 2) return part.replace(/^```(\w+) .*$/m, "```$1")
      return part
        .replace(/^import .*\n/gm, "")
        .replace(
          /<(\w+)((?:\s+\w+="[^"]*")*)\s*\/>/g,
          (tag, name: string, attributes: string) =>
            COMPONENTS[name]?.(attributesOf(attributes)) ?? tag
        )
        .replace(/<Step title="([^"]*)">/g, "### $1")
        .replace(
          /<Callout(?: title="([^"]*)")?>([\s\S]*?)<\/Callout>/g,
          (_, title: string | undefined, text: string) =>
            [
              ...(title ? [`**${title}**`, ""] : []),
              ...text
                .trim()
                .split("\n")
                .map((l) => l.trim()),
            ]
              .map((l) => `> ${l}`.trimEnd())
              .join("\n")
        )
        .replace(/<Frame>[\s\S]*?<\/Frame>\n?/g, "")
        .replace(/<\/?Steps?>/g, "")
        .replace(
          /\]\((\/[^)]*)\)/g,
          (_, path: string) =>
            `](${absoluteUrl(path.replace(/^(\/docs[^#]*)/, "$1.md"))})`
        )
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
  return `# ${doc.title}\n\n${doc.description}\n\n${body.trim()}\n`
}

/** Index for language models, at /llms.txt. */
export function llmsTxt() {
  const of = (path: string) => pages.find((p) => p.path === path)!
  const sections = docsNav.map(
    (s) =>
      `## ${s.title}\n\n${s.items.map((i) => bullet(i.title, `${i.href}.md`, of(i.href).description)).join("\n")}`
  )
  return `# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n\nComponents hold no state: the parent passes it, see [State](${absoluteUrl("/docs/state.md")}). Every page below is Markdown.\n\n${sections.join("\n\n")}\n\n## Blocks\n\n${bullet("Blocks", "/blocks", of("/blocks").summary)}\n`
}
