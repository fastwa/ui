import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/registry/fastwa/ui/progress"

const ROWS = [
  { label: "Marina Costa", size: "1.4 GB" },
  { label: "Product Team", size: "960 MB" },
  { label: "Family", size: "610 MB" },
]

export function Storage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage storage</CardTitle>
        <CardDescription>
          4.2 GB of 16 GB used by chats and media.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Progress value={26} />
        <div className="flex flex-col divide-y rounded-2xl bg-wa-surface-emphasized px-4">
          {ROWS.map((r) => (
            <div key={r.label} className="flex justify-between py-3 text-sm">
              <span>{r.label}</span>
              <span className="text-muted-foreground">{r.size}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
