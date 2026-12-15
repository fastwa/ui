import type { Metadata } from "next"

import { CodeBlock } from "@/docs/components/code-block"
import { Callout, Code, DocsPage, H2, P, Step, Steps } from "@/docs/components/docs-page"
import { PackageCommand } from "@/docs/components/package-command"
import { NAMESPACE, REGISTRY_URL } from "@/docs/registry"

export const metadata: Metadata = { title: "Installation" }

export default function InstallationPage() {
  const config = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "${NAMESPACE}": "${REGISTRY_URL}/r/{name}.json"
  }
}`
  return (
    <DocsPage
      href="/docs/installation"
      title="Installation"
      description="Add the registry to a Next.js project with Tailwind CSS v4, then install the theme and the components you need."
      toc={[
        { id: "new-project", title: "New project" },
        { id: "assets", title: "Binary assets" },
        { id: "this-repo", title: "Working on the registry" },
      ]}
    >
      <H2 id="new-project">New project</H2>
      <Steps>
        <Step title="Create a project">
          <PackageCommand args="shadcn@latest init" />
          <P>
            This sets up Tailwind CSS, the <Code>cn()</Code> helper and <Code>components.json</Code>. An existing shadcn project works too.
          </P>
        </Step>
        <Step title="Register the namespace">
          <P>
            Add <Code>{NAMESPACE}</Code> to <Code>components.json</Code> so the CLI knows where the items live:
          </P>
          <CodeBlock code={config} lang="json" title="components.json" />
        </Step>
        <Step title="Install the theme">
          <PackageCommand args={`shadcn@latest add ${NAMESPACE}/theme`} />
          <P>
            This writes the light and dark tokens and the <Code>wa-*</Code> utilities into your global CSS.
          </P>
        </Step>
        <Step title="Add components">
          <PackageCommand args={`shadcn@latest add ${NAMESPACE}/message-bubble ${NAMESPACE}/composer`} />
          <P>Dependencies such as Radix UI and other registry items are installed along the way.</P>
        </Step>
        <Step title="Use them">
          <CodeBlock
            title="app/page.tsx"
            code={`import { MessageBubble, MessageContent } from "@/components/ui/message-bubble"

export default function Page() {
  return (
    <div className="bg-wa-chat-wallpaper p-4">
      <MessageBubble direction="outgoing" tail>
        <MessageContent time="10:41">Hello!</MessageContent>
      </MessageBubble>
    </div>
  )
}`}
          />
        </Step>
      </Steps>

      <H2 id="assets">Binary assets</H2>
      <P>
        Registry items only carry text files. Two features need images that you copy once from this repository into <Code>public/</Code>:
      </P>
      <CodeBlock
        lang="bash"
        code={`# emoji sprite sheets, used by emoji, emoji-picker, reaction-picker…
cp -r <fastwa-ui>/public/emoji/40/*.webp public/emoji/40/

# doodle wallpaper, used by chat-panel
mkdir -p public/wallpaper && cp <fastwa-ui>/public/wallpaper/doodle.webp public/wallpaper/`}
      />
      <Callout>Both fall back gracefully when missing: emoji use the system font and the chat panel shows a plain wallpaper color.</Callout>

      <H2 id="this-repo">Working on the registry</H2>
      <P>
        The registry is served from this app. <Code>registry.json</Code> is generated, and <Code>shadcn build</Code> writes one JSON file per
        item to <Code>public/r</Code>:
      </P>
      <CodeBlock
        lang="bash"
        code={`npm run dev                    # docs and registry on http://localhost:3000
node scripts/registry/gen-registry.mjs scripts/registry/theme.json registry.json
npm run registry:build         # shadcn build → public/r/*.json`}
      />
      <P>
        Set <Code>NEXT_PUBLIC_REGISTRY_URL</Code> when you deploy, so the commands in these docs point at your host.
      </P>
    </DocsPage>
  )
}
