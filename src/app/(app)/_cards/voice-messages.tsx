import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import VoiceMessageDemo from "@/examples/voice-message-demo"

export function VoiceMessages() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Voice messages</CardTitle>
        <CardDescription>
          Waveform, playback speed and played state.
        </CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <VoiceMessageDemo />
      </div>
    </Card>
  )
}
