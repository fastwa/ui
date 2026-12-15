import type { Metadata } from "next"
import Link from "next/link"

import { CodeBlock } from "@/docs/components/code-block"
import { Callout, Code, DocsPage, H2, P } from "@/docs/components/docs-page"
import { ComponentPreview } from "@/docs/components/component-preview"
import EmojiDemo from "@/docs/examples/emoji-demo"
import { readSource, toProjectImports } from "@/docs/registry"

export const metadata: Metadata = { title: "Emoji sprites" }

export default function EmojiPage() {
  return (
    <DocsPage
      href="/docs/emoji"
      title="Emoji sprites"
      description="3,787 emoji rendered from the sprite sheets in the capture, with the system font as fallback."
      toc={[
        { id: "setup", title: "Setup" },
        { id: "sheets", title: "How the sheets work" },
        { id: "order", title: "Sheet order" },
      ]}
    >
      <ComponentPreview
        preview={<EmojiDemo />}
        code={<CodeBlock code={toProjectImports(readSource("src/docs/examples/emoji-demo.tsx"))} title="emoji-demo.tsx" />}
      />

      <H2 id="setup">Setup</H2>
      <P>
        Wrap your app in <Code>EmojiSpriteProvider</Code>. <Link href="/docs/components/emoji-picker" className="underline underline-offset-4">EmojiPicker</Link>,{" "}
        <Link href="/docs/components/reaction-picker" className="underline underline-offset-4">ReactionPicker</Link>, message reactions,
        channel posts, <Code>{"<Emoji>"}</Code> and <Code>{"<EmojiText>"}</Code> then draw sprites. Without the provider they render the
        system emoji font.
      </P>
      <CodeBlock
        code={`import { EmojiSpriteProvider } from "@/components/ui/emoji"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <EmojiSpriteProvider baseUrl="/emoji/40">{children}</EmojiSpriteProvider>
}`}
      />
      <Callout title="Copy the sheets">
        The CLI installs <Code>public/emoji/40/map.json</Code>. The 152 <Code>.webp</Code> sheets are binary, so copy them yourself (see{" "}
        <Link href="/docs/installation#assets" className="underline underline-offset-4">Installation</Link>).
      </Callout>

      <H2 id="sheets">How the sheets work</H2>
      <P>
        Each sheet is 200×200 with 40px cells in a 5×5 grid; the last one is 4 columns wide. <Code>map.json</Code> maps a lowercase hexcode
        without <Code>FE0F</Code> (for example <Code>1f44d-1f3fb</Code>) to <Code>[sheet, col, row]</Code>. <Code>{"<Emoji>"}</Code> scales
        the sheet with <Code>background-size</Code>, so any size stays crisp down to about 16px.
      </P>

      <H2 id="order">Sheet order</H2>
      <P>The capture had no emoji table, so the map was rebuilt and checked against the sheets:</P>
      <ol className="ml-6 list-decimal leading-7 [&>li]:mt-1.5">
        <li>emoji up to Unicode 14, sorted by the UTF-16 string of the fully-qualified sequence, without ♀ ♂ ⚕</li>
        <li>two non-Unicode flags</li>
        <li>Unicode 15.0</li>
        <li>Unicode 15.1, with the Sark flag after the running sequences</li>
        <li>Unicode 16.0</li>
        <li>three non-Unicode stickers (two F1 cars and a ball)</li>
      </ol>
    </DocsPage>
  )
}
