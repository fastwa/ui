import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/fastwa/ui/tabs"

const TILES = [
  "#1daa61",
  "#5e47de",
  "#d42a66",
  "#027eb5",
  "#c4532d",
  "#008069",
  "#7f66ff",
  "#ffbc38",
]

export function SharedMedia() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Media, links and docs</CardTitle>
        <CardDescription>148 items shared in this chat.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="media">
          <TabsList>
            <TabsTrigger value="media">Media</TabsTrigger>
            <TabsTrigger value="docs">Docs</TabsTrigger>
            <TabsTrigger value="links">Links</TabsTrigger>
          </TabsList>
          <TabsContent value="media" className="grid grid-cols-4 gap-1 pt-3">
            {TILES.map((c) => (
              <div
                key={c}
                className="aspect-square rounded-md"
                style={{ background: c }}
              />
            ))}
          </TabsContent>
          <TabsContent value="docs" className="flex flex-col gap-2 pt-3">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </TabsContent>
          <TabsContent
            value="links"
            className="pt-3 text-sm text-muted-foreground"
          >
            No links
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
