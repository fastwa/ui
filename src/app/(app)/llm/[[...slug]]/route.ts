import { docs, getDoc } from "@/lib/content"
import { toMarkdown } from "@/lib/llm"

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug.split("/").filter(Boolean) }))
}

/** Docs as Markdown. next.config.ts rewrites /docs/<page>.md to here. */
export async function GET(
  _: Request,
  { params }: RouteContext<"/llm/[[...slug]]">
) {
  const doc = getDoc(((await params).slug ?? []).join("/"))
  if (!doc) return new Response("Not found", { status: 404 })
  // The HTML page is the one to index.
  return new Response(toMarkdown(doc), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  })
}
