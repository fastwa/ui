import fs from "node:fs"
import path from "node:path"

/** One file of `src/content/docs`. `title` and `description` are its frontmatter. */
export type Doc = {
  /** Path under /docs: "" for the introduction, "theming", "components/button". */
  slug: string
  /** Path under `src/content/docs`, without the extension. */
  file: string
  title: string
  description: string
  /** Markdown and JSX after the frontmatter. */
  body: string
}

const ROOT = path.join(
  /*turbopackIgnore: true*/ process.cwd(),
  "src/content/docs"
)

function readDoc(file: string): Doc {
  const source = fs.readFileSync(
    path.join(/*turbopackIgnore: true*/ ROOT, `${file}.mdx`),
    "utf8"
  )
  const [, head = "", body = source] =
    source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
  const field = (name: string) =>
    head
      .match(new RegExp(`^${name}: *(.*)$`, "m"))?.[1]
      .replace(/^"(.*)"$/, "$1")
      .replace(/\\"/g, '"')
  const title = field("title")
  const description = field("description")
  if (!title || !description)
    throw new Error(
      `src/content/docs/${file}.mdx needs a title and a description in its frontmatter`
    )
  return {
    slug: file.replace(/(^|\/)index$/, ""),
    file,
    title,
    description,
    body: body.trim(),
  }
}

export const docs = (fs.readdirSync(ROOT, { recursive: true }) as string[])
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => readDoc(f.slice(0, -4).replaceAll("\\", "/")))

const bySlug = new Map(docs.map((d) => [d.slug, d]))
export const getDoc = (slug: string) => bySlug.get(slug)
