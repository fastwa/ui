import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/fastwa/ui/card"
import VoiceMessageDemo from "@/docs/examples/voice-message-demo"

export function VoiceMessages() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Voice messages</CardTitle>
        <CardDescription>Waveform, playback speed and played state.</CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <VoiceMessageDemo />
      </div>
    </Card>
  )
}
