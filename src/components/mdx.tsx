import Link from "next/link"

import { CodeBlock } from "@/components/code-block"
import { ColorSwatch } from "@/components/color-swatch"
import { ComponentPreview } from "@/components/component-preview"
import { Code, P, Step, Steps, Table } from "@/components/docs-page"
import { PackageCommand } from "@/components/package-command"
import {
  componentGroups,
  dependenciesOf,
  getItem,
  installTarget,
  NAMESPACE,
  readSource,
  registryConfig,
  toProjectImports,
  tokenGroups,
} from "@/lib/registry"

/** Live example with its source: `src/examples/<name>-demo.tsx`. */
export async function Preview({ name }: { name: string }) {
  const { default: Example } = await import(`@/examples/${name}-demo`)
  return (
    <ComponentPreview
      preview={<Example />}
      code={
        <CodeBlock
          code={toProjectImports(readSource(`src/examples/${name}-demo.tsx`))}
          title={`${name}-demo.tsx`}
        />
      }
    />
  )
}

/** CLI command, npm dependencies and source of a registry item. */
export function Install({ name }: { name: string }) {
  const item = getItem(name)
  if (!item)
    throw new Error(
      `<Install name="${name}" />: not in src/registry/fastwa/ui/_registry.ts`
    )
  // 332 sources would swamp the page: the grid gives each icon's own command.
  const files = name === "icons" ? [] : (item.files ?? [])
  return (
    <Steps>
      <Step title="Run the following command:">
        <PackageCommand args={`shadcn@latest add ${NAMESPACE}/${name}`} />
        <P className="text-sm text-muted-foreground">
          Register the <Code>{NAMESPACE}</Code> namespace in{" "}
          <Code>components.json</Code> first, see{" "}
          <Link
            href="/docs/installation"
            className="underline underline-offset-4"
          >
            Installation
          </Link>
          .
        </P>
      </Step>
      {!!item.dependencies?.length && (
        <Step title="Or install the dependencies manually:">
          <PackageCommand kind="add" args={item.dependencies.join(" ")} />
        </Step>
      )}
      {files.length > 0 && (
        <Step title="…and copy the source into your project:">
          {files.map((f) => {
            const target = installTarget(item, f)
            return (
              <CodeBlock
                key={target}
                code={toProjectImports(readSource(f.path))}
                lang={target.endsWith(".json") ? "json" : "tsx"}
                title={target}
                collapsible
              />
            )
          })}
        </Step>
      )}
    </Steps>
  )
}

/** Registry items that come along with `name`. */
export function Dependencies({ name }: { name: string }) {
  const { items, icons } = dependenciesOf(name)
  return (
    <>
      <P>
        The CLI also installs {items.length > 0 && "these items"}
        {icons > 0 && (
          <>
            {items.length > 0 && " and "}
            {icons} {icons === 1 ? "icon" : "icons"} from{" "}
            <Link
              href="/docs/components/icons"
              className="underline underline-offset-4"
            >
              Icons
            </Link>
          </>
        )}
        {items.length > 0 ? ":" : "."}
      </P>
      <div className="flex flex-wrap gap-2">
        {items.map((d) => (
          <Link
            key={d.name}
            href={
              d.type === "registry:ui"
                ? `/docs/components/${d.name}`
                : "/docs/theming"
            }
            className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-wa-highlight"
          >
            {d.title ?? d.name}
          </Link>
        ))}
      </div>
    </>
  )
}

/** Cards of one sidebar group. */
export function ComponentGrid({ group }: { group: string }) {
  const items = componentGroups.find((g) => g.title === group)?.items
  if (!items)
    throw new Error(
      `<ComponentGrid group="${group}" />: no such group in src/lib/registry.ts`
    )
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <Link
          key={c.name}
          href={`/docs/components/${c.name}`}
          className="group flex flex-col gap-1 rounded-2xl border p-4 transition-colors hover:bg-wa-highlight"
        >
          <span className="font-medium">{c.title ?? c.name}</span>
          <span className="line-clamp-2 text-sm text-muted-foreground">
            {c.description}
          </span>
        </Link>
      ))}
    </div>
  )
}

/** Values of the theme, from `scripts/registry/theme.json`. Colors copy on click. */
export function TokenTable({ group }: { group: keyof typeof tokenGroups }) {
  const mono = (text: string) => (
    <code className="font-mono text-xs break-all">{text}</code>
  )
  const { head, rows } = tokenGroups[group]
  return (
    <Table
      head={head}
      rows={rows.map(([name, ...values]) => [
        mono(name),
        ...values.map((v, i) =>
          head.length === 3 ? (
            v ? (
              <ColorSwatch
                key={i}
                value={v}
                label={`${name}, ${head[i + 1].toLowerCase()}`}
              />
            ) : (
              <span key={i} className="text-muted-foreground">
                —
              </span>
            )
          ) : (
            mono(v)
          )
        ),
      ])}
    />
  )
}

/** `components.json` with the namespace pointing at this site. */
export function RegistryConfig() {
  return <CodeBlock code={registryConfig} lang="json" title="components.json" />
}

export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-56 items-center justify-center rounded-2xl border p-6">
      {children}
    </div>
  )
}
