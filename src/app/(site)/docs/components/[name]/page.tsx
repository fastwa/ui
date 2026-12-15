import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CodeBlock } from "@/docs/components/code-block"
import { ComponentPreview } from "@/docs/components/component-preview"
import { Code, DocsPage, H2, P, Step, Steps } from "@/docs/components/docs-page"
import { PackageCommand } from "@/docs/components/package-command"
import { components, componentGroups, getItem, installTarget, NAMESPACE, readSource, toProjectImports } from "@/docs/registry"

export function generateStaticParams() {
  return components.map((c) => ({ name: c.name }))
}

export async function generateMetadata({ params }: PageProps<"/docs/components/[name]">): Promise<Metadata> {
  const item = getItem((await params).name)
  return item ? { title: item.title ?? item.name, description: item.description } : {}
}

export default async function ComponentPage({ params }: PageProps<"/docs/components/[name]">) {
  const { name } = await params
  const item = getItem(name)
  if (!item || item.type !== "registry:ui") notFound()

  const { default: Example } = await import(`@/docs/examples/${name}-demo`)
  const files = (item.files ?? []).map((f) => ({ target: installTarget(item, f), code: toProjectImports(readSource(f.path)) }))
  const source = files.find((f) => f.target.endsWith(".tsx"))?.code ?? ""
  const exports = [...source.matchAll(/export\s*\{([\s\S]*?)\}/g)]
    .flatMap((m) => m[1].split(","))
    .map((s) => s.trim())
    .filter((s) => /^[A-Z]/.test(s) && !s.endsWith("Variants"))
  const deps = item.dependencies ?? []
  const registryDeps = (item.registryDependencies ?? [])
    .map((d) => getItem(d.replace(`${NAMESPACE}/`, "")))
    .filter((d) => d !== undefined)

  return (
    <DocsPage
      href={`/docs/components/${name}`}
      title={item.title ?? name}
      section={componentGroups.find((g) => g.items.includes(item))?.title}
      description={item.description}
      toc={[
        { id: "installation", title: "Installation" },
        { id: "usage", title: "Usage" },
        ...(registryDeps.length ? [{ id: "dependencies", title: "Dependencies" }] : []),
      ]}
    >
      <ComponentPreview
        preview={<Example />}
        code={<CodeBlock code={toProjectImports(readSource(`src/docs/examples/${name}-demo.tsx`))} title={`${name}-demo.tsx`} />}
      />

      <H2 id="installation">Installation</H2>
      <Steps>
        <Step title="Run the following command:">
          <PackageCommand args={`shadcn@latest add ${NAMESPACE}/${name}`} />
          <P className="text-sm text-muted-foreground">
            Register the <Code>{NAMESPACE}</Code> namespace in <Code>components.json</Code> first, see{" "}
            <Link href="/docs/installation" className="underline underline-offset-4">Installation</Link>.
          </P>
        </Step>
        {deps.length > 0 && (
          <Step title="Or install the dependencies manually:">
            <PackageCommand kind="add" args={deps.join(" ")} />
          </Step>
        )}
        <Step title="…and copy the source into your project:">
          {files.map((f) => (
            <CodeBlock key={f.target} code={f.code} lang={f.target.endsWith(".json") ? "json" : "tsx"} title={f.target} collapsible />
          ))}
        </Step>
      </Steps>

      <H2 id="usage">Usage</H2>
      <CodeBlock code={`import {\n${exports.map((n) => `  ${n},`).join("\n")}\n} from "@/components/ui/${name}"`} />

      {registryDeps.length > 0 && (
        <>
          <H2 id="dependencies">Dependencies</H2>
          <P>The CLI also installs these items:</P>
          <div className="flex flex-wrap gap-2">
            {registryDeps.map((d) => (
              <Link
                key={d.name}
                href={d.type === "registry:ui" ? `/docs/components/${d.name}` : "/docs/theming"}
                className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-wa-highlight"
              >
                {d.title ?? d.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </DocsPage>
  )
}
