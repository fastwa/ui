import { IcCode } from "@/registry/fastwa/icons/ic-code"

import { cn } from "@/lib/utils"
import { highlight } from "@/lib/highlight"
import { CopyButton } from "./copy-button"

export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  collapsible = false,
  className,
}: {
  code: string
  lang?: string
  title?: string
  collapsible?: boolean
  className?: string
}) {
  const html = await highlight(code.trimEnd(), lang)
  const folded = collapsible && code.split("\n").length > 24

  return (
    <figure
      className={cn(
        "group/code relative overflow-hidden rounded-2xl border bg-wa-wash",
        className
      )}
    >
      {title ? (
        <figcaption className="flex h-11 items-center gap-2 border-b px-4 text-sm text-muted-foreground">
          <IcCode className="size-4" />
          <span className="flex-1 truncate font-mono text-[13px]">{title}</span>
          <CopyButton value={code} className="-mr-2" />
        </figcaption>
      ) : (
        <CopyButton
          value={code}
          className="absolute top-2 right-2 z-10 bg-wa-wash"
        />
      )}
      <div
        className={cn(
          "docs-code",
          folded &&
            "max-h-72 overflow-hidden group-has-[input:checked]/code:max-h-none"
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {folded && (
        <label className="absolute inset-x-0 bottom-0 flex cursor-pointer justify-center bg-gradient-to-t from-wa-wash via-wa-wash/80 to-transparent pt-16 pb-3 group-has-[input:checked]/code:static group-has-[input:checked]/code:border-t group-has-[input:checked]/code:bg-none group-has-[input:checked]/code:py-2">
          <input type="checkbox" className="peer sr-only" />
          <span className="inline-flex h-8 items-center rounded-full bg-background px-4 text-sm font-medium shadow-wa-bubble peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
            <span className="group-has-[input:checked]/code:hidden">
              Expand
            </span>
            <span className="hidden group-has-[input:checked]/code:inline">
              Collapse
            </span>
          </span>
        </label>
      )}
    </figure>
  )
}
