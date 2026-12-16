import { Kbd, Shortcut } from "@/registry/fastwa/ui/kbd"

export default function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
      <Kbd>Esc</Kbd>
      <Shortcut modifiers={["ctrl", "alt"]} keys={["N"]} />
      <Shortcut modifiers={["mod", "shift"]} keys={["M"]} platform="mac" />
    </div>
  )
}
