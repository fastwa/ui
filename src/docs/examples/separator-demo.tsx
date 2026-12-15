import { Separator } from "@/registry/fastwa/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-sm">
      <p className="font-medium">Contact info</p>
      <p className="text-muted-foreground">Marina Costa · +55 11 90000-0000</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Media</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Links</span>
      </div>
    </div>
  )
}
