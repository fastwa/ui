import { Info, WifiOff } from "lucide-react"

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"

export default function AlertDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert variant="accent">
        <Info />
        <AlertContent>
          <AlertTitle>Get notified of new messages</AlertTitle>
          <AlertDescription>Turn on desktop notifications</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="warning">
        <WifiOff />
        Phone not connected
      </Alert>
    </div>
  )
}
