"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import type { NavSection } from "@/lib/registry"

export function DocsSidebar({ nav }: { nav: NavSection[] }) {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Documentation"
      className="flex flex-col gap-6 pb-10 text-sm"
    >
      {nav.map((section) => (
        <div key={section.title} className="flex flex-col gap-0.5">
          <h4 className="mb-1 px-3 text-xs font-medium text-muted-foreground">
            {section.title}
          </h4>
          {section.items.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 transition-colors hover:bg-wa-highlight",
                  active &&
                    "bg-wa-active-row font-medium text-foreground hover:bg-wa-active-row"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
