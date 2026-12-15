import type { Metadata } from "next"

import { CodeBlock } from "@/docs/components/code-block"
import { Code, DocsPage, H2, P, Table } from "@/docs/components/docs-page"
import theme from "../../../../../scripts/registry/theme.json"

export const metadata: Metadata = { title: "Theming" }

const light = theme.light as Record<string, string>
const dark = theme.dark as Record<string, string>
const extras = theme.theme as Record<string, string>

const groups: [string, string, (k: string) => boolean][] = [
  ["shadcn", "Standard shadcn variables, so any shadcn component picks up the WDS palette.", (k) => !k.startsWith("wa-") && k !== "radius"],
  ["surfaces", "Action, surface and state colors.", (k) => k.startsWith("wa-") && !k.startsWith("wa-bubble") && !k.startsWith("wa-avatar") && !k.startsWith("wa-chat")],
  ["conversation", "Wallpaper and message bubbles.", (k) => k.startsWith("wa-bubble") || k.startsWith("wa-chat")],
  ["avatars", "The 11-color placeholder palette used by Avatar and getAvatarColor().", (k) => k.startsWith("wa-avatar")],
]

function Swatch({ value }: { value?: string }) {
  if (!value) return <span className="text-muted-foreground">—</span>
  return (
    <span className="flex items-center gap-2">
      <span
        className="size-5 shrink-0 rounded-md border bg-[repeating-conic-gradient(#ccc_0_25%,#fff_0_50%)] bg-size-[8px_8px]"
        aria-hidden
      >
        <span className="block size-full rounded-[5px]" style={{ background: value }} />
      </span>
      <code className="font-mono text-xs">{value}</code>
    </span>
  )
}

export default function ThemingPage() {
  const keys = Object.keys(light)
  return (
    <DocsPage
      href="/docs/theming"
      title="Theming"
      description="CSS variables for light and dark mode, mapped from the WDS tokens found in the capture."
      toc={[
        { id: "convention", title: "Convention" },
        ...groups.map(([id]) => ({ id, title: id[0].toUpperCase() + id.slice(1), depth: 3 as const })),
        { id: "shadows-motion", title: "Shadows and motion" },
        { id: "typography", title: "Typography" },
      ]}
    >
      <H2 id="convention">Convention</H2>
      <P>
        Colors are CSS variables in <Code>:root</Code> and <Code>.dark</Code>, exposed to Tailwind through <Code>@theme inline</Code>. A
        variable named <Code>--wa-wash</Code> becomes the utilities <Code>bg-wa-wash</Code>, <Code>text-wa-wash</Code> and so on. Dark mode
        is the <Code>.dark</Code> class on <Code>html</Code>.
      </P>
      <CodeBlock
        lang="css"
        code={`:root {
  --primary: ${light.primary};
  --wa-bubble-outgoing: ${light["wa-bubble-outgoing"]};
}

.dark {
  --primary: ${dark.primary};
  --wa-bubble-outgoing: ${dark["wa-bubble-outgoing"]};
}

@theme inline {
  --color-primary: var(--primary);
  --color-wa-bubble-outgoing: var(--wa-bubble-outgoing);
}`}
      />

      {groups.map(([id, lead, match]) => (
        <section key={id} className="flex flex-col gap-4">
          <h3 id={id} className="mt-4 scroll-mt-24 text-lg font-semibold capitalize">{id}</h3>
          <P className="text-muted-foreground">{lead}</P>
          <Table
            head={["Variable", "Light", "Dark"]}
            rows={keys.filter(match).map((k) => [<code key="k" className="font-mono text-xs">--{k}</code>, <Swatch key="l" value={light[k]} />, <Swatch key="d" value={dark[k]} />])}
          />
        </section>
      ))}

      <H2 id="shadows-motion">Shadows and motion</H2>
      <Table
        head={["Token", "Value"]}
        rows={Object.entries(extras)
          .filter(([k]) => k.startsWith("shadow") || k.startsWith("ease"))
          .map(([k, v]) => [<code key="k" className="font-mono text-xs">--{k}</code>, <code key="v" className="font-mono text-xs break-all">{v}</code>])}
      />
      <P>
        Radius: <Code>--radius: {light.radius}</Code>. Bubbles use 7.5px corners, menus and dialogs 16 to 24px.
      </P>

      <H2 id="typography">Typography</H2>
      <P>
        WDS uses a proprietary typeface, so the theme falls back to the classic WhatsApp Web stack: <Code>{extras["font-sans"]}</Code>. The
        WDS body sizes line up with Tailwind&apos;s <Code>text-base</Code>, <Code>text-sm</Code> and <Code>text-xs</Code>.
      </P>
    </DocsPage>
  )
}
