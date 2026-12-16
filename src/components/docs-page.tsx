import * as React from "react"
import Link from "next/link"
import { IcChevronLeft } from "@/registry/fastwa/icons/ic-chevron-left"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"

import { cn } from "@/lib/utils"
import { absoluteUrl, getPage, imagePath } from "@/lib/pages"
import { flatNav } from "@/lib/registry"
import { CopyPage } from "./copy-page"
import { JsonLd } from "./json-ld"
import { TableOfContents, type TocItem } from "./toc"

/** Frame of a docs page. Title and description come from the frontmatter of its MDX file. */
export function DocsPage({
  href,
  toc = [],
  children,
}: {
  href: string
  toc?: TocItem[]
  children: React.ReactNode
}) {
  const { title, section, description, summary = description } = getPage(href)
  const i = flatNav.findIndex((n) => n.href === href)
  const prev = flatNav[i - 1]
  const next = i >= 0 ? flatNav[i + 1] : undefined

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article className="min-w-0 pb-16">
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": "TechArticle",
                headline: title,
                description: summary,
                url: absoluteUrl(href),
                image: absoluteUrl(imagePath(href)),
                inLanguage: "en",
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { name: "Docs", path: "/docs" },
                  ...(href.startsWith("/docs/components/")
                    ? [{ name: "Components", path: "/docs/components" }]
                    : []),
                  ...(href === "/docs" ? [] : [{ name: title, path: href }]),
                ].map((c, n) => ({
                  "@type": "ListItem",
                  position: n + 1,
                  name: c.name,
                  item: absoluteUrl(c.path),
                })),
              },
            ],
          }}
        />
        <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
          {section && (
            <>
              <IcChevronRight className="size-3.5" />
              <span>{section}</span>
            </>
          )}
          <IcChevronRight className="size-3.5" />
          <span className="text-foreground">{title}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[32px] leading-10 font-bold tracking-tight">
            {title}
          </h1>
          <CopyPage path={`${href}.md`} url={absoluteUrl(`${href}.md`)} />
        </div>
        {description && (
          <p className="mt-2 text-lg text-muted-foreground">{description}</p>
        )}
        <div className="mt-8 flex flex-col gap-5">{children}</div>
        <nav
          className="mt-14 flex items-center justify-between gap-4 border-t pt-6"
          aria-label="Pagination"
        >
          {prev ? (
            <Link
              href={prev.href}
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-wa-highlight"
            >
              <IcChevronLeft className="size-4" /> {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={next.href}
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-wa-highlight"
            >
              {next.title} <IcChevronRight className="size-4" />
            </Link>
          )}
        </nav>
      </article>
      <aside className="hidden xl:block">
        <div className="sticky top-24">
          <TableOfContents items={toc} />
        </div>
      </aside>
    </div>
  )
}

export function P({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("leading-7", className)} {...props} />
}

export function Code({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "rounded-md bg-wa-wash px-1.5 py-0.5 font-mono text-[13px]",
        className
      )}
      {...props}
    />
  )
}

export function Steps({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-4 border-l pl-8 [counter-reset:step]">{children}</div>
  )
}

export function Step({
  title,
  children,
}: {
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="relative flex flex-col gap-4 pb-8 last:pb-0">
      <h4 className="docs-step text-base font-semibold [counter-increment:step]">
        {title}
      </h4>
      {children}
    </div>
  )
}

export function Callout({
  title,
  children,
}: {
  title?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3 rounded-2xl border bg-wa-wash p-4 text-sm leading-6">
      <IcInfo className="mt-0.5 size-4 shrink-0 text-wa-action-emphasized" />
      <div>
        {title && <p className="font-medium">{title}</p>}
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

export function Table({
  head,
  rows,
}: {
  head: React.ReactNode[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border">
      <table className="w-full text-sm">
        <thead className="bg-wa-wash text-left">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-2.5 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
