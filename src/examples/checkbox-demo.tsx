import { Checkbox } from "@/registry/fastwa/ui/checkbox"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3 text-sm">
        <Checkbox defaultChecked /> Stay logged in
      </label>
      <label className="flex items-center gap-3 text-sm">
        <Checkbox shape="circle" defaultChecked /> Select message
      </label>
    </div>
  )
}
