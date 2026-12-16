import { cacheLife } from "next/cache"
import { codeToHtml } from "shiki"

export async function highlight(code: string, lang: string = "tsx") {
  "use cache"
  // The same code always gives the same HTML. With the default lifetime the
  // pages would expire every 15 minutes and be rendered again in production,
  // where the source files they show are not available.
  cacheLife({ stale: Infinity, revalidate: Infinity, expire: Infinity })
  return codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  })
}
