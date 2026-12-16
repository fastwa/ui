import { Button } from "@/registry/fastwa/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"

const NOTIFICATIONS = [
  {
    id: "messages",
    label: "Message notifications",
    description: "Show a banner for new messages.",
    checked: true,
  },
  {
    id: "previews",
    label: "Show previews",
    description: "Include message text in the banner.",
    checked: true,
  },
  {
    id: "reactions",
    label: "Reaction notifications",
    description: "Get notified when someone reacts.",
    checked: false,
  },
  {
    id: "calls",
    label: "Incoming calls",
    description: "Ring on this computer too.",
    checked: false,
  },
]

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Choose what shows up while you&apos;re away.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {NOTIFICATIONS.map((n) => (
          <label key={n.id} className="flex gap-3">
            <Checkbox defaultChecked={n.checked} className="mt-0.5" />
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-medium">{n.label}</span>
              <span className="text-sm text-muted-foreground">
                {n.description}
              </span>
            </span>
          </label>
        ))}
      </CardContent>
      <CardFooter>
        <Button size="sm" className="w-full">
          Save preferences
        </Button>
      </CardFooter>
    </Card>
  )
}
