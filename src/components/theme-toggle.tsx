"use client"

import * as React from "react"
import { Moon } from "lucide-react"
import { IcBrightnessMedium } from "@/registry/fastwa/lib/icons"

import { Button } from "@/registry/fastwa/ui/button"

const root = () => document.documentElement

export function ThemeToggle() {
  // The script in the root layout already did this before the first paint. In
  // development, Strict Mode clears the attribute, so it is applied again.
  React.useLayoutEffect(() => {
    const saved = document.cookie.match(/(?:^|; )theme=([^;]*)/)
    if (saved) root().setAttribute("data-theme", decodeURIComponent(saved[1]))
  }, [])

  const toggle = () => {
    const theme =
      root().getAttribute("data-theme") === "dark" ? "light" : "dark"
    root().setAttribute("data-theme", theme)
    document.cookie = `theme=${encodeURIComponent(theme)}; path=/; max-age=31536000; SameSite=Lax`
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={toggle}
    >
      <IcBrightnessMedium className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  )
}
