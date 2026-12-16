"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type TocItem = { id: string; title: string; depth?: 2 | 3 }

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = React.useState<string | undefined>(items[0]?.id)

  React.useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el)
    if (!headings.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [items])

  if (!items.length) return null
  return (
    <div className="flex flex-col gap-2 text-sm">
      <p className="font-medium">On This Page</p>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            item.depth === 3 && "pl-4",
            active === item.id && "font-medium text-foreground"
          )}
        >
          {item.title}
        </a>
      ))}
    </div>
  )
}
