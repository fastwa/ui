import * as React from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Info } from "lucide-react"

import { cn } from "@/lib/utils"
import { flatNav } from "@/docs/registry"
import { TableOfContents, type TocItem } from "./toc"

export function DocsPage({
  href,
  title,
  description,
  section,
  toc = [],
  children,
}: {
  href: string
  title: string
  description?: React.ReactNode
  section?: string
  toc?: TocItem[]
  children: React.ReactNode
}) {
  const i = flatNav.findIndex((n) => n.href === href)
  const prev = flatNav[i - 1]
  const next = i >= 0 ? flatNav[i + 1] : undefined

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article className="min-w-0 pb-16">
        <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/docs" className="hover:text-foreground">Docs</Link>
          {section && (
            <>
              <ChevronRight className="size-3.5" />
              <span>{section}</span>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{title}</span>
        </div>
        <h1 className="text-[32px] leading-10 font-bold tracking-tight">{title}</h1>
        {description && <p className="mt-2 text-lg text-muted-foreground">{description}</p>}
        <div className="mt-8 flex flex-col gap-5">{children}</div>
        <nav className="mt-14 flex items-center justify-between gap-4 border-t pt-6" aria-label="Pagination">
          {prev ? (
            <Link href={prev.href} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-wa-highlight">
              <ChevronLeft className="size-4" /> {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-wa-highlight">
              {next.title} <ChevronRight className="size-4" />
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

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-8 scroll-mt-24 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">
      <a href={`#${id}`}>{children}</a>
    </h2>
  )
}

export function P({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("leading-7", className)} {...props} />
}

export function Code({ className, ...props }: React.ComponentProps<"code">) {
  return <code className={cn("rounded-md bg-wa-wash px-1.5 py-0.5 font-mono text-[13px]", className)} {...props} />
}

export function A({ className, ...props }: React.ComponentProps<typeof Link>) {
  return <Link className={cn("font-medium underline underline-offset-4 hover:text-wa-action-emphasized", className)} {...props} />
}

export function Ul({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul className={cn("ml-6 list-disc leading-7 [&>li]:mt-1.5", className)} {...props} />
}

export function Steps({ children }: { children: React.ReactNode }) {
  return <div className="ml-4 border-l pl-8 [counter-reset:step]">{children}</div>
}

export function Step({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="relative flex flex-col gap-4 pb-8 last:pb-0">
      <h4 className="docs-step text-base font-semibold [counter-increment:step]">{title}</h4>
      {children}
    </div>
  )
}

export function Callout({ title, children }: { title?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl border bg-wa-wash p-4 text-sm leading-6">
      <Info className="mt-0.5 size-4 shrink-0 text-wa-action-emphasized" />
      <div>
        {title && <p className="font-medium">{title}</p>}
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

export function Table({ head, rows }: { head: React.ReactNode[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border">
      <table className="w-full text-sm">
        <thead className="bg-wa-wash text-left">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2.5 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-2.5 align-top">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
