import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { blockPreviews } from "@/lib/blocks"
import { blocks, getItem } from "@/lib/registry"

export function generateStaticParams() {
  return blocks.map((b) => ({ name: b.name }))
}

export async function generateMetadata({
  params,
}: PageProps<"/view/[name]">): Promise<Metadata> {
  const item = getItem((await params).name)
  // The block alone, also shown in /blocks: keep only that page in search results.
  return item
    ? {
        title: item.title ?? item.name,
        description: item.description,
        robots: { index: false, follow: true },
      }
    : {}
}

export default async function BlockView({ params }: PageProps<"/view/[name]">) {
  const { name } = await params
  const Preview = blockPreviews[name]
  if (!Preview) notFound()
  return (
    <main className="h-svh">
      <Preview />
    </main>
  )
}
