"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const links = [
  { title: "Home", href: "/" },
  { title: "Docs", href: "/docs" },
  { title: "Components", href: "/docs/components" },
  { title: "Blocks", href: "/blocks" },
]

export function MainNav() {
  const pathname = usePathname()
  return (
    <nav className="hidden items-center gap-1 text-sm md:flex">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={cn(
            "rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground",
            (l.href === "/" || l.href === "/docs"
              ? pathname === l.href
              : pathname.startsWith(l.href)) && "font-medium text-foreground"
          )}
        >
          {l.title}
        </Link>
      ))}
    </nav>
  )
}
