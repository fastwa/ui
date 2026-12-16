import { Button } from "@/registry/fastwa/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"

const OPTIONS = [
  { value: "everyone", label: "Everyone" },
  { value: "contacts", label: "My contacts" },
  { value: "except", label: "My contacts except…" },
  { value: "nobody", label: "Nobody" },
]

export function Privacy() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Last seen and online</CardTitle>
        <CardDescription>
          If you don&apos;t share yours, you won&apos;t be able to see other
          people&apos;s.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          defaultValue="contacts"
          aria-label="Who can see my last seen"
        >
          {OPTIONS.map((o) => (
            <label key={o.value} className="flex items-center gap-3 text-sm">
              <RadioGroupItem value={o.value} /> {o.label}
            </label>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        <Button size="sm" className="w-full">
          Save
        </Button>
      </CardFooter>
    </Card>
  )
}
