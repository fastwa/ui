import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/pages"

/** `/view/*` stays crawlable on purpose: crawlers have to open it to see its noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
