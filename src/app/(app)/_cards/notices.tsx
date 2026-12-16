import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import {
  IcDevices,
  IcNotifications,
  IcShieldVerified,
} from "@/registry/fastwa/lib/icons"

export function Notices() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <Alert variant="accent">
          <IcNotifications />
          <AlertContent>
            <AlertTitle>Get notified of new messages</AlertTitle>
            <AlertDescription>Turn on desktop notifications</AlertDescription>
          </AlertContent>
        </Alert>
        <Alert variant="warning">
          <IcDevices />
          Phone not connected
        </Alert>
        <Alert>
          <IcShieldVerified />
          Your chats are end-to-end encrypted
        </Alert>
      </CardContent>
    </Card>
  )
}
