import { Slider } from "@/registry/fastwa/ui/slider"

export default function SliderDemo() {
  return (
    <Slider
      defaultValue={[60]}
      className="w-full max-w-sm"
      aria-label="Volume"
    />
  )
}
