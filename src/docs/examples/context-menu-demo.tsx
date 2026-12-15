import { Copy, Pin, Reply, Star, Trash2 } from "lucide-react"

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
        <ContextMenuItem><Reply /> Reply <ContextMenuShortcut>R</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem><Copy /> Copy</ContextMenuItem>
        <ContextMenuItem><Pin /> Pin</ContextMenuItem>
        <ContextMenuItem><Star /> Star</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive"><Trash2 /> Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
