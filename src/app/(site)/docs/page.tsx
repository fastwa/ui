import type { Metadata } from "next"
import Link from "next/link"

import { A, Callout, Code, DocsPage, H2, P, Ul } from "@/docs/components/docs-page"
import { blocks, components } from "@/docs/registry"

export const metadata: Metadata = { title: "Introduction" }

export default function IntroductionPage() {
  return (
    <DocsPage
      href="/docs"
      title="Introduction"
      description="Messaging components that you copy into your app and own. This is not a package you install from npm."
      toc={[
        { id: "open-code", title: "Open code" },
        { id: "what-is-inside", title: "What is inside" },
        { id: "design-tokens", title: "Design tokens" },
        { id: "assets", title: "Assets and licensing" },
      ]}
    >
      <P>
        Fastwa UI is a set of chat interface components modeled on the WhatsApp Web design system (WDS): its colors, radii, shadows,
        motion curves and layout metrics. The components are built with React, Tailwind CSS v4 and Radix UI, and are distributed through a{" "}
        <A href="/docs/installation">shadcn registry</A>, so the CLI writes their source straight into your project.
      </P>

      <H2 id="open-code">Open code</H2>
      <P>
        Every component lands in <Code>components/ui</Code> as a plain <Code>.tsx</Code> file. You can read it, restyle it or rewrite it.
        No wrapper library hides how a bubble tail is drawn or how the emoji tray finds its sprite.
      </P>
      <Ul>
        <li>Variants use <Code>class-variance-authority</Code>, and class names are merged with <Code>cn()</Code>.</li>
        <li>Primitives (menus, dialogs, tooltips, sliders) come from Radix UI.</li>
        <li>Icons come from <Code>lucide-react</Code>, and toasts from <Code>sonner</Code>.</li>
      </Ul>

      <H2 id="what-is-inside">What is inside</H2>
      <Ul>
        <li>
          <Link href="/docs/components" className="font-medium underline underline-offset-4">{components.length} components</Link>: primitives,
          overlays, the conversation (list, bubbles, composer), media, expressions (emoji, stickers, GIFs, reactions), calls, status and channels.
        </li>
        <li>
          <Link href="/blocks" className="font-medium underline underline-offset-4">{blocks.length} blocks</Link>: complete Chats, Calls, Status,
          Communities and Settings screens wired with demo data.
        </li>
        <li>
          A <Link href="/docs/theming" className="font-medium underline underline-offset-4">theme</Link> with light and dark tokens mapped onto the
          shadcn variables.
        </li>
      </Ul>

      <H2 id="design-tokens">Design tokens</H2>
      <P>
        The theme maps the WDS semantic colors onto the standard shadcn variables (<Code>--background</Code>, <Code>--primary</Code>,{" "}
        <Code>--muted-foreground</Code>…), so any shadcn component you already use picks them up. Messaging-specific values (bubbles, wallpaper,
        the 11-color avatar palette) live under the <Code>wa-*</Code> prefix, for example <Code>bg-wa-bubble-outgoing</Code>.
      </P>

      <H2 id="assets">Assets and licensing</H2>
      <P>
        The emoji sprite sheets and the doodle wallpaper were taken from a WhatsApp Web network capture. They are WhatsApp artwork, so check
        your licensing before you ship them in a product. The kit does not include WhatsApp or Meta logos and is not affiliated with either
        company.
      </P>
      <Callout title="Demo data">Every name, number and message in the examples is fictional.</Callout>
    </DocsPage>
  )
}
