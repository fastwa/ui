import { Skeleton } from "@/components/ui/skeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/fastwa/ui/tabs"

export default function TabsDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <Tabs defaultValue="media">
        <TabsList>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="docs">Docs</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
        </TabsList>
        <TabsContent value="media" className="grid grid-cols-4 gap-1 pt-2">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="aspect-square rounded-md" />
          ))}
        </TabsContent>
        <TabsContent
          value="docs"
          className="pt-2 text-sm text-muted-foreground"
        >
          No docs
        </TabsContent>
        <TabsContent
          value="links"
          className="pt-2 text-sm text-muted-foreground"
        >
          No links
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="chats">
        <TabsList variant="pill">
          <TabsTrigger value="chats">Chats</TabsTrigger>
          <TabsTrigger value="calls">Calls</TabsTrigger>
          <TabsTrigger value="status">Status</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
