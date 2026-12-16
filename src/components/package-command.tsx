"use client"

import * as React from "react"
import { Terminal } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "./copy-button"

const MANAGERS = ["pnpm", "npm", "yarn", "bun"] as const
type Manager = (typeof MANAGERS)[number]

const listeners = new Set<() => void>()
function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener("storage", cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener("storage", cb)
  }
}
function read(): Manager {
  try {
    const v = localStorage.getItem("package-manager")
    if (v && (MANAGERS as readonly string[]).includes(v)) return v as Manager
  } catch {}
  return "npm"
}
function write(m: Manager) {
  try {
    localStorage.setItem("package-manager", m)
  } catch {}
  listeners.forEach((l) => l())
}

const COMMANDS: Record<"dlx" | "add", Record<Manager, string>> = {
  dlx: { pnpm: "pnpm dlx", npm: "npx", yarn: "yarn dlx", bun: "bunx --bun" },
  add: {
    pnpm: "pnpm add",
    npm: "npm install",
    yarn: "yarn add",
    bun: "bun add",
  },
}

export function PackageCommand({
  kind = "dlx",
  args,
}: {
  kind?: "dlx" | "add"
  args: string
}) {
  const manager = React.useSyncExternalStore(
    subscribe,
    read,
    () => "npm" as Manager
  )
  const command = `${COMMANDS[kind][manager]} ${args}`
  return (
    <div className="overflow-hidden rounded-2xl border bg-wa-wash">
      <div className="flex h-11 items-center gap-1 border-b px-3">
        <Terminal className="mr-1 size-4 text-muted-foreground" />
        {MANAGERS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => write(m)}
            className={cn(
              "h-7 cursor-pointer rounded-full px-2.5 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground",
              m === manager && "bg-background text-foreground shadow-wa-bubble"
            )}
          >
            {m}
          </button>
        ))}
        <CopyButton value={command} className="ml-auto -mr-1" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6">
        <code>{command}</code>
      </pre>
    </div>
  )
}
