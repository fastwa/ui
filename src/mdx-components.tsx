import type { MDXComponents } from "mdx/types"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { CodeBlock } from "@/components/code-block"
import { Callout, Code, Step, Steps } from "@/components/docs-page"
import {
  ComponentGrid,
  Dependencies,
  Frame,
  Install,
  Preview,
  RegistryConfig,
  TokenTable,
} from "@/components/mdx"
import { PackageCommand } from "@/components/package-command"

/** Opens other sites in a new tab and routes the rest through next/link. */
function Anchor({ href = "", className, ...props }: React.ComponentProps<"a">) {
  const styles = cn(
    "font-medium underline underline-offset-4 hover:text-wa-action-emphasized",
    className
  )
  if (/^https?:/.test(href))
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={styles}
        {...props}
      />
    )
  return <Link href={href} className={styles} {...props} />
}

type FenceProps = {
  children: React.ReactElement<{ className?: string; children: string }>
  title?: string
}

/**
 * What Markdown turns into in `src/content/docs`. The components at the end can
 * be used there without importing them; `src/lib/llm.ts` has their plain
 * Markdown version, so add new ones in both places.
 */
const components: MDXComponents = {
  h2: ({ id, children }) => (
    <h2
      id={id}
      className="mt-8 scroll-mt-24 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0"
    >
      <a href={`#${id}`}>{children}</a>
    </h2>
  ),
  h3: ({ id, children }) => (
    <h3 id={id} className="mt-4 scroll-mt-24 text-lg font-semibold">
      {children}
    </h3>
  ),
  p: (props) => <p className="leading-7" {...props} />,
  a: Anchor,
  ul: (props) => (
    <ul className="ml-6 list-disc leading-7 [&>li]:mt-1.5" {...props} />
  ),
  ol: (props) => (
    <ol className="ml-6 list-decimal leading-7 [&>li]:mt-1.5" {...props} />
  ),
  code: Code,
  pre: ({ children, title }: FenceProps) => (
    <CodeBlock
      code={children.props.children}
      lang={children.props.className?.replace("language-", "") ?? "text"}
      title={title}
    />
  ),
  table: (props) => (
    <div className="overflow-x-auto rounded-2xl border">
      <table
        className="w-full text-sm [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top [&_th]:px-4 [&_th]:py-2.5 [&_th]:font-medium [&_thead]:bg-wa-wash [&_thead]:text-left [&_tr+tr]:border-t [&_tbody]:border-t"
        {...props}
      />
    </div>
  ),
  Callout,
  ComponentGrid,
  Dependencies,
  Frame,
  Install,
  PackageCommand,
  Preview,
  RegistryConfig,
  Step,
  Steps,
  TokenTable,
}

export function useMDXComponents(): MDXComponents {
  return components
}
