import { Spinner } from "@/registry/fastwa/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <Spinner size={40} track />
      <Spinner size={40} progress={65} />
    </div>
  )
}
