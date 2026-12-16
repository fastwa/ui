import createMDX from "@next/mdx"
import type { NextConfig } from "next"
import path from "node:path"

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Files read from disk when an unknown address is looked up in production.
  // Without them in the function it answers 500, not 404.
  outputFileTracingIncludes: {
    "/*": [
      "./src/content/docs/**/*.mdx",
      "./src/app/icon.png",
      "./src/assets/fonts/*.ttf",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/docs/:path*.mdx",
        destination: "/docs/:path*.md",
        permanent: true,
      },
    ]
  },
  // Every docs page is also served as Markdown: /docs/theming.md, /docs/components/button.md.
  async rewrites() {
    return [
      { source: "/docs.md", destination: "/llm" },
      { source: "/docs/:path*.md", destination: "/llm/:path*" },
    ]
  },
}

// Plugins are named, not imported: Turbopack can't receive functions. Local ones need an absolute path.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm", "remark-frontmatter"],
    rehypePlugins: [
      "rehype-slug",
      "rehype-mdx-code-props",
      path.resolve("src/lib/rehype-toc.ts"),
    ],
  },
})

export default withMDX(nextConfig)
