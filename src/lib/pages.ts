import type { Metadata } from "next"

import { docs } from "@/lib/content"
import { blocks, docsNav, SITE_URL } from "@/lib/registry"

export const SITE_NAME = "fastwa/ui"
export const SITE_TITLE =
  "fastwa/ui - Messaging components for React and Tailwind CSS"
export const SITE_DESCRIPTION =
  "Chat, calls, status and emoji components for React and Tailwind CSS, styled after WhatsApp Web. Add them with the shadcn CLI and own the code."

export type Page = {
  path: string
  title: string
  /** Shown under the page title. */
  description: string
  section?: string
  /** Longer text for search results and link previews. Defaults to `description`. */
  summary?: string
}

/** Every page search engines should know about: metadata, sitemap, preview images and llms.txt all read this list. */
export const pages: Page[] = [
  { path: "/", title: SITE_NAME, description: SITE_DESCRIPTION },
  {
    path: "/blocks",
    title: "Blocks",
    description:
      "Complete screens wired with demo data. Copy one into your app and make it yours.",
    summary: `Complete messaging screens for React and Tailwind CSS: ${blocks.map((b) => b.title).join(", ")}. Copy one into your app and make it yours.`,
  },
  ...docs.map((d) => {
    const item = d.slug.startsWith("components/")
      ? d.slug.slice("components/".length)
      : null
    return {
      path: d.slug ? `/docs/${d.slug}` : "/docs",
      title: d.title,
      description: d.description,
      section: docsNav.find((s) =>
        s.items.some((i) => i.href === (d.slug ? `/docs/${d.slug}` : "/docs"))
      )?.title,
      summary: item
        ? `${d.description} A React and Tailwind CSS component you add with the shadcn CLI.`
        : undefined,
    }
  }),
]

const byPath = new Map(pages.map((p) => [p.path, p]))

export function getPage(path: string): Page {
  const page = byPath.get(path)
  if (!page) throw new Error(`No entry for ${path} in src/lib/pages.ts`)
  return page
}

export const imagePath = (path: string) =>
  `/og${path === "/" ? "/home" : path}.png`

export function pageMetadata(path: string): Metadata {
  const page = getPage(path)
  const home = path === "/"
  const title = home ? SITE_TITLE : page.title
  // Previews show the site name apart, so the title says the section instead.
  const preview = page.section ? `${title} - ${page.section}` : title
  const description = page.summary ?? page.description
  const images = [
    { url: imagePath(path), width: 1200, height: 630, alt: page.title },
  ]
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...(path.startsWith("/docs") && {
        types: { "text/markdown": `${path}.md` },
      }),
    },
    openGraph: {
      title: preview,
      description,
      url: path,
      type: path.startsWith("/docs") ? "article" : "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: preview,
      description,
      images,
    },
  }
}

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href
