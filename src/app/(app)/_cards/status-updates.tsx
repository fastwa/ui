import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StatusImageRing } from "@/registry/fastwa/ui/status"

const UPDATES = [
  {
    name: "Marina Costa",
    initials: "MC",
    color: "pink",
    time: "Today at 10:12",
    total: 3,
    seen: 0,
  },
  {
    name: "Lucas Almeida",
    initials: "LA",
    color: "cobalt",
    time: "Today at 09:40",
    total: 4,
    seen: 2,
  },
  {
    name: "Beatriz Lima",
    initials: "BL",
    color: "orange",
    time: "Yesterday",
    total: 2,
    seen: 2,
  },
] as const

export function StatusUpdates() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status</CardTitle>
        <CardDescription>
          Segmented rings show what you haven&apos;t seen yet.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {UPDATES.map((u) => (
          <div key={u.name} className="flex items-center gap-3">
            <StatusImageRing total={u.total} seen={u.seen} size={48}>
              <Avatar>
                <AvatarFallback color={u.color}>{u.initials}</AvatarFallback>
              </Avatar>
            </StatusImageRing>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-base">{u.name}</span>
              <span className="text-sm text-muted-foreground">{u.time}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
