import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DocsPage } from "@/components/docs-page"
import { docs, getDoc } from "@/lib/content"
import { pageMetadata } from "@/lib/pages"

type Props = PageProps<"/docs/[[...slug]]">

const docOf = async (params: Props["params"]) =>
  getDoc(((await params).slug ?? []).join("/"))
const hrefOf = (slug: string) => (slug ? `/docs/${slug}` : "/docs")

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug.split("/").filter(Boolean) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = await docOf(params)
  return doc ? pageMetadata(hrefOf(doc.slug)) : {}
}

/** Every page under /docs is a file of `src/content/docs`. */
export default async function Page({ params }: Props) {
  const doc = await docOf(params)
  if (!doc) notFound()
  const { default: Content, toc } = await import(
    `@/content/docs/${doc.file}.mdx`
  )
  return (
    <DocsPage href={hrefOf(doc.slug)} toc={toc}>
      <Content />
    </DocsPage>
  )
}
