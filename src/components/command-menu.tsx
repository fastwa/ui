"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CornerDownLeft, Menu } from "lucide-react"
import { IcDescription } from "@/registry/fastwa/icons/ic-description"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"

import { cn } from "@/lib/utils"
import type { NavSection } from "@/lib/registry"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { Kbd } from "@/registry/fastwa/ui/kbd"

export function CommandMenu({ nav }: { nav: NavSection[] }) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(0)
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const q = query.trim().toLowerCase()
  const sections = nav
    .map((s) => ({
      ...s,
      items: s.items.filter(
        (i) =>
          !q ||
          i.title.toLowerCase().includes(q) ||
          s.title.toLowerCase().includes(q)
      ),
    }))
    .filter((s) => s.items.length)
  const flat = sections.flatMap((s) => s.items)

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  const openMenu = (next: boolean) => {
    setOpen(next)
    if (next) {
      setQuery("")
      setActive(0)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const next =
        (active + (e.key === "ArrowDown" ? 1 : -1) + flat.length) %
        Math.max(flat.length, 1)
      setActive(next)
      listRef.current
        ?.querySelector(`[data-index="${next}"]`)
        ?.scrollIntoView({ block: "nearest" })
    } else if (e.key === "Enter" && flat[active]) {
      e.preventDefault()
      go(flat[active].href)
    }
  }
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Menu"
        className="md:hidden"
        onClick={() => openMenu(true)}
      >
        <Menu />
      </Button>
      <button
        type="button"
        onClick={() => openMenu(true)}
        className="hidden h-9 w-56 cursor-pointer items-center gap-2 rounded-full bg-wa-wash px-3 text-sm text-muted-foreground transition-colors hover:bg-wa-highlight md:flex lg:w-64"
      >
        <IcSearch className="size-4" />
        <span className="flex-1 text-left">Search documentation…</span>
        <Kbd>Ctrl K</Kbd>
      </button>
      <Dialog open={open} onOpenChange={openMenu}>
        <DialogContent
          className="top-[15%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-lg"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Search documentation</DialogTitle>
          <DialogDescription className="sr-only">
            Type to filter pages, use the arrow keys and Enter to open one.
          </DialogDescription>
          <div className="flex items-center gap-3 border-b px-4">
            <IcSearch className="size-4 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
              }}
              onKeyDown={onKeyDown}
              placeholder="Search components and pages…"
              className="h-12 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div
            ref={listRef}
            className="max-h-[min(420px,60vh)] overflow-y-auto p-2"
          >
            {sections.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No results found.
              </p>
            )}
            {sections.map((s) => (
              <div key={s.title} className="pb-2">
                <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  {s.title}
                </div>
                {s.items.map((item) => {
                  const i = flat.indexOf(item)
                  return (
                    <button
                      key={item.href}
                      type="button"
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(item.href)}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm",
                        i === active && "bg-wa-highlight"
                      )}
                    >
                      <IcDescription className="size-4 text-muted-foreground" />
                      <span className="flex-1">{item.title}</span>
                      {i === active && (
                        <CornerDownLeft className="size-3.5 text-muted-foreground" />
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
