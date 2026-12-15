import { Button } from "@/registry/fastwa/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/fastwa/ui/card"
import { Switch } from "@/registry/fastwa/ui/switch"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Disappearing messages</CardTitle>
        <CardDescription>New messages in this chat vanish after the time you pick.</CardDescription>
        <CardAction>
          <Switch defaultChecked aria-label="Disappearing messages" />
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">Default timer: 7 days</CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="gray" size="sm">Learn more</Button>
        <Button size="sm">Change timer</Button>
      </CardFooter>
    </Card>
  )
}
