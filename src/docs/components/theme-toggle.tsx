"use client"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/registry/fastwa/ui/button"

export function ThemeToggle() {
  const toggle = () => {
    const theme = document.documentElement.classList.toggle("dark") ? "dark" : "light"
    try {
      localStorage.setItem("theme", theme)
    } catch {}
  }

  return (
    <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle}>
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  )
}
