import { Suspense } from "react"

import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/fastwa/ui/tabs"

export function ComponentPreview({
  preview,
  code,
  toolbar,
  className,
}: {
  preview: React.ReactNode
  code: React.ReactNode
  toolbar?: React.ReactNode
  className?: string
}) {
  return (
    <Tabs defaultValue="preview" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <TabsList variant="pill">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        {toolbar}
      </div>
      <TabsContent value="preview">
        <div
          className={cn(
            "flex min-h-[360px] w-full items-center justify-center rounded-2xl border bg-background p-6 dark:bg-black sm:p-10",
            className
          )}
        >
          <Suspense
            fallback={<Skeleton className="h-40 w-full max-w-md rounded-2xl" />}
          >
            {preview}
          </Suspense>
        </div>
      </TabsContent>
      <TabsContent value="code">{code}</TabsContent>
    </Tabs>
  )
}
