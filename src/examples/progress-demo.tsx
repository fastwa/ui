import { Progress } from "@/registry/fastwa/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={42} />
      <Progress />
    </div>
  )
}
