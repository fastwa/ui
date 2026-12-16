"use client"

import * as React from "react"
import { Moon } from "lucide-react"
import { IcBrightnessMedium } from "@/registry/fastwa/icons/ic-brightness-medium"

import { Button } from "@/registry/fastwa/ui/button"

/** The saved theme, or the system's. Same rule as the script in the root layout. */
function readTheme() {
  const saved = document.cookie.match(/(?:^|; )theme=([^;]*)/)
  if (saved) return decodeURIComponent(saved[1])
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function ThemeToggle() {
  // Strict Mode clears the attribute on its remount in development. A no-op in production.
  React.useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", readTheme())
  }, [])

  const toggle = () => {
    const theme = readTheme() === "dark" ? "light" : "dark"
    document.documentElement.setAttribute("data-theme", theme)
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
