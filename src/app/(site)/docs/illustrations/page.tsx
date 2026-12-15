import type { Metadata } from "next"
import Link from "next/link"

import { CodeBlock } from "@/docs/components/code-block"
import { Callout, Code, DocsPage, H2, P } from "@/docs/components/docs-page"
import ChatPanelDemo from "@/docs/examples/chat-panel-demo"
import MediaComposerDemo from "@/docs/examples/media-composer-demo"
import NativeSelectDemo from "@/docs/examples/native-select-demo"
import TooltipDemo from "@/docs/examples/tooltip-demo"

export const metadata: Metadata = { title: "Illustrations" }

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-56 items-center justify-center rounded-2xl border p-6">{children}</div>
}

export default function IllustrationsPage() {
  return (
    <DocsPage
      href="/docs/illustrations"
      title="Illustrations"
      description="The artwork and inline SVGs that came with the capture, and where the kit uses them."
      toc={[
        { id: "wallpaper", title: "Doodle wallpaper" },
        { id: "caret", title: "Tooltip caret" },
        { id: "chevron", title: "Select chevron" },
        { id: "cursors", title: "Annotation cursors" },
        { id: "not-included", title: "Not included" },
      ]}
    >
      <H2 id="wallpaper">Doodle wallpaper</H2>
      <P>
        A 540×960 webp with alpha. <Link href="/docs/components/chat-panel" className="underline underline-offset-4">ChatPanel</Link> uses it
        as a CSS mask filled with <Code>--wa-chat-doodle</Code> over <Code>--wa-chat-wallpaper</Code>, so the same file works in light and
        dark mode. Pass <Code>pattern={"{false}"}</Code> to hide it or <Code>doodleUrl</Code> to swap it.
      </P>
      <Frame>
        <ChatPanelDemo />
      </Frame>
      <CodeBlock
        lang="css"
        code={`/* what ChatPanel renders */
section::before {
  background: var(--wa-chat-doodle);
  mask-image: url(/wallpaper/doodle.webp);
  mask-size: 400px auto;
  mask-repeat: repeat;
}`}
      />

      <H2 id="caret">Tooltip caret</H2>
      <P>
        WhatsApp Web draws tooltip carets as a soft tab rather than a sharp triangle. Pass <Code>arrow</Code> to{" "}
        <Code>TooltipContent</Code> or <Code>PopoverContent</Code>.
      </P>
      <Frame>
        <div className="flex flex-col items-center gap-6">
          <svg viewBox="0 0 21 8" width={126} height={48} aria-hidden className="fill-wa-inverse">
            <path fillRule="evenodd" clipRule="evenodd" d="M0 0C4 0 7.819 8 10.5 8C13.1815 8 17.0005 0 21 0H0Z" />
          </svg>
          <TooltipDemo />
        </div>
      </Frame>
      <CodeBlock code={`<path d="M0 0C4 0 7.819 8 10.5 8C13.1815 8 17.0005 0 21 0H0Z" /> {/* viewBox 0 0 21 8 */}`} />

      <H2 id="chevron">Select chevron</H2>
      <P>
        The 12×12 triangle inlined in the capture&apos;s CSS, drawn in <Code>currentColor</Code> by{" "}
        <Link href="/docs/components/native-select" className="underline underline-offset-4">NativeSelect</Link>.
      </P>
      <Frame>
        <NativeSelectDemo />
      </Frame>

      <H2 id="cursors">Annotation cursors</H2>
      <P>
        A pen and an I-beam from the PDF viewer, dark with a white outline so they read on any image. The{" "}
        <Link href="/docs/components/media-composer" className="underline underline-offset-4">MediaComposer</Link> draw and text tools use
        them, and they are exported as <Code>ANNOTATION_CURSORS</Code>.
      </P>
      <P className="text-sm text-muted-foreground">Pick the pencil or the text tool and hover the image:</P>
      <MediaComposerDemo />

      <H2 id="not-included">Not included</H2>
      <Callout>
        The capture also contained the WhatsApp and Meta AI logos. They are trademarks, so the kit leaves them out. Empty-state and onboarding
        illustrations load separately and were not in the capture.
      </Callout>
    </DocsPage>
  )
}
