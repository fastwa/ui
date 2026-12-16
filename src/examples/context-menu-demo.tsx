import {
  IcContentCopy,
  IcDelete,
  IcGrade,
  IcPushPin,
  IcReply,
} from "@/registry/fastwa/lib/icons"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"

export default function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <IcReply /> Reply <ContextMenuShortcut>R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <IcContentCopy /> Copy
        </ContextMenuItem>
        <ContextMenuItem>
          <IcPushPin /> Pin
        </ContextMenuItem>
        <ContextMenuItem>
          <IcGrade /> Star
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <IcDelete /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
