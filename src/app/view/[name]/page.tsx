import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { blockPreviews } from "@/docs/blocks"
import { blocks, getItem } from "@/docs/registry"

export function generateStaticParams() {
  return blocks.map((b) => ({ name: b.name }))
}

export async function generateMetadata({ params }: PageProps<"/view/[name]">): Promise<Metadata> {
  const item = getItem((await params).name)
  return item ? { title: item.title ?? item.name } : {}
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
