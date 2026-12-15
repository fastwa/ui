import { Grid3x3, Link2, Video } from "lucide-react"

import { ActionTile } from "@/registry/fastwa/ui/action-tile"
import { CallsIllustration } from "@/registry/fastwa/ui/call"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/fastwa/ui/card"

export function Calls() {
  return (
    <Card className="items-center text-center">
      <CardContent>
        <CallsIllustration />
      </CardContent>
      <CardHeader className="justify-items-center">
        <CardTitle className="text-lg font-normal">Voice and video calling</CardTitle>
        <CardDescription className="text-balance">Share your screen, react with emoji and more, with up to 32 people.</CardDescription>
      </CardHeader>
      <CardFooter className="gap-1">
        <ActionTile variant="circle" tone="primary" icon={<Video />} label="Start call" />
        <ActionTile variant="circle" icon={<Link2 />} label="New call link" />
        <ActionTile variant="circle" icon={<Grid3x3 />} label="Call a number" />
      </CardFooter>
    </Card>
  )
}
