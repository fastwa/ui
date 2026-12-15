import type { Metadata } from "next"
import Link from "next/link"

import { DocsPage, H2, P } from "@/docs/components/docs-page"
import { componentGroups, components } from "@/docs/registry"

export const metadata: Metadata = { title: "Components" }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export default function ComponentsIndex() {
  return (
    <DocsPage
      href="/docs/components"
      title="Components"
      description={`${components.length} components built on the WDS-style theme. Each one is a registry item you can add with the shadcn CLI.`}
      toc={componentGroups.map((g) => ({ id: slug(g.title), title: g.title }))}
    >
      {componentGroups.map((g) => (
        <section key={g.title} className="flex flex-col gap-4">
          <H2 id={slug(g.title)}>{g.title}</H2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((c) => (
              <Link
                key={c.name}
                href={`/docs/components/${c.name}`}
                className="group flex flex-col gap-1 rounded-2xl border p-4 transition-colors hover:bg-wa-highlight"
              >
                <span className="font-medium">{c.title ?? c.name}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground">{c.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <P className="text-sm text-muted-foreground">
        Looking for whole screens? See <Link href="/blocks" className="underline underline-offset-4">Blocks</Link>.
      </P>
    </DocsPage>
  )
}
