import { IcDialpad } from "@/registry/fastwa/icons/ic-dialpad"
import { IcLink } from "@/registry/fastwa/icons/ic-link"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"

import { ActionTile } from "@/registry/fastwa/ui/action-tile"
import { CallsIllustration } from "@/registry/fastwa/ui/call"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function Calls() {
  return (
    <Card className="items-center text-center">
      <CardContent>
        <CallsIllustration />
      </CardContent>
      <CardHeader className="justify-items-center">
        <CardTitle className="text-lg font-normal">
          Voice and video calling
        </CardTitle>
        <CardDescription className="text-balance">
          Share your screen, react with emoji and more, with up to 32 people.
        </CardDescription>
      </CardHeader>
      <CardFooter className="gap-1">
        <ActionTile
          variant="circle"
          tone="primary"
          icon={<IcVideocam />}
          label="Start call"
        />
        <ActionTile variant="circle" icon={<IcLink />} label="New call link" />
        <ActionTile
          variant="circle"
          icon={<IcDialpad />}
          label="Call a number"
        />
      </CardFooter>
    </Card>
  )
}
