import { NativeSelect, NativeSelectOption } from "@/registry/fastwa/ui/native-select"

export default function NativeSelectDemo() {
  return (
    <NativeSelect defaultValue="7d" aria-label="Default message timer" className="w-60">
      <NativeSelectOption value="24h">24 hours</NativeSelectOption>
      <NativeSelectOption value="7d">7 days</NativeSelectOption>
      <NativeSelectOption value="90d">90 days</NativeSelectOption>
      <NativeSelectOption value="off">Off</NativeSelectOption>
    </NativeSelect>
  )
}
