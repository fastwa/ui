import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"

const options = [
  { value: "everyone", label: "Everyone" },
  { value: "contacts", label: "My contacts" },
  { value: "nobody", label: "Nobody" },
]

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="contacts" aria-label="Last seen">
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-3 text-sm">
          <RadioGroupItem value={o.value} /> {o.label}
        </label>
      ))}
    </RadioGroup>
  )
}
