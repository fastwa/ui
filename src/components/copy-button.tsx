"use client"

import * as React from "react"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"

import { cn } from "@/lib/utils"

export function CopyButton({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      onClick={() =>
        navigator.clipboard.writeText(value).then(() => setCopied(true))
      }
      className={cn(
        "flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-wa-highlight hover:text-foreground [&_svg]:size-4",
        className
      )}
    >
      {copied ? <IcCheck /> : <IcContentCopy />}
    </button>
  )
}
