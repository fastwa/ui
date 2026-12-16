import { Badge, BadgeDot } from "@/registry/fastwa/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge>3</Badge>
      <Badge>128</Badge>
      <Badge variant="muted">12</Badge>
      <BadgeDot />
      <Badge variant="tonal" size="lg">
        Business
      </Badge>
      <Badge variant="secondary" size="lg">
        Admin
      </Badge>
      <Badge variant="outline" size="lg">
        Draft
      </Badge>
    </div>
  )
}
