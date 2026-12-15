import { Card, CardContent, CardFooter, CardHeader } from "@/registry/fastwa/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

function SkeletonHeader() {
  return (
    <CardHeader className="gap-2">
      <Skeleton className="h-5 w-32 rounded-md" />
      <Skeleton className="h-4 w-56 rounded-md" />
    </CardHeader>
  )
}

export function SkeletonChatList({ rows = 4 }: { rows?: number }) {
  return (
    <Card>
      <SkeletonHeader />
      <CardContent className="flex flex-col gap-4">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-12 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-2/5 rounded-md" />
              <Skeleton className="h-3 w-3/4 rounded-md" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function SkeletonForm({ fields = 2 }: { fields?: number }) {
  return (
    <Card>
      <SkeletonHeader />
      <CardContent className="flex flex-col gap-4">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-10 rounded-full" />
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Skeleton className="h-9 w-full rounded-full" />
      </CardFooter>
    </Card>
  )
}

export function SkeletonChecklist({ rows = 3 }: { rows?: number }) {
  return (
    <Card>
      <SkeletonHeader />
      <CardContent className="flex flex-col gap-4">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-start gap-3">
            <Skeleton className="size-4 rounded-sm" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-40 rounded-md" />
              <Skeleton className="h-3 w-52 rounded-md" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function SkeletonMedia() {
  return (
    <Card>
      <SkeletonHeader />
      <CardContent>
        <Skeleton className="h-40 rounded-2xl" />
      </CardContent>
    </Card>
  )
}
