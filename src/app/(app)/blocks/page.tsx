import type { Metadata } from "next"
import Link from "next/link"
import { IcOpenInNew } from "@/registry/fastwa/icons/ic-open-in-new"

import { blockPreviews } from "@/lib/blocks"
import { CodeBlock } from "@/components/code-block"
import { ComponentPreview } from "@/components/component-preview"
import { CopyButton } from "@/components/copy-button"
import {
  blocks,
  installTarget,
  NAMESPACE,
  readSource,
  toProjectImports,
} from "@/lib/registry"
import { pageMetadata } from "@/lib/pages"

export const metadata: Metadata = pageMetadata("/blocks")

export default function BlocksPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <section className="flex flex-col items-center gap-4 py-16 text-center sm:py-20">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Building blocks for messaging apps
        </h1>
        <p className="max-w-2xl text-lg text-balance text-muted-foreground">
          Complete screens wired with demo data. Copy one into your app and make
          it yours.
        </p>
        <div className="flex gap-3">
          <a
            href={`#${blocks[0]?.name}`}
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Browse Blocks
          </a>
          <Link
            href="/docs/installation"
            className="inline-flex h-10 items-center rounded-full px-5 text-sm font-medium text-wa-action-emphasized hover:bg-wa-highlight"
          >
            Installation
          </Link>
        </div>
      </section>

      <div className="flex flex-col gap-16 pb-20">
        {blocks.map((block) => {
          const Preview = blockPreviews[block.name]
          if (!Preview) return null
          const command = `npx shadcn@latest add ${NAMESPACE}/${block.name}`
          const files = (block.files ?? []).map((f) => ({
            target: installTarget(block, f),
            code: toProjectImports(readSource(f.path)),
          }))
          return (
            <section
              key={block.name}
              id={block.name}
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold">
                  <a href={`#${block.name}`}>{block.title ?? block.name}</a>
                </h2>
                <p className="text-sm text-muted-foreground">
                  {block.description}
                </p>
              </div>
              <ComponentPreview
                className="h-[760px] items-stretch justify-start overflow-x-auto overflow-y-hidden p-0 sm:p-0"
                preview={<Preview />}
                code={
                  <div className="flex flex-col gap-4">
                    {files.map((f) => (
                      <CodeBlock
                        key={f.target}
                        code={f.code}
                        title={f.target}
                        collapsible
                      />
                    ))}
                  </div>
                }
                toolbar={
                  <div className="ml-auto flex items-center gap-2">
                    <div className="hidden h-9 items-center gap-1 rounded-full bg-wa-wash pr-1 pl-4 font-mono text-[13px] sm:flex">
                      {command}
                      <CopyButton value={command} />
                    </div>
                    <Link
                      href={`/view/${block.name}`}
                      target="_blank"
                      aria-label="Open in new tab"
                      className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-wa-highlight hover:text-foreground"
                    >
                      <IcOpenInNew className="size-4" />
                    </Link>
                  </div>
                }
              />
            </section>
          )
        })}
      </div>
    </div>
  )
}
