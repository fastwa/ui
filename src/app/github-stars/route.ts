import { cacheLife } from "next/cache"

/** Stars of the repository, or null when GitHub doesn't answer. */
async function getStars(): Promise<number | null> {
  "use cache"
  try {
    const response = await fetch("https://api.github.com/repos/fastwa/ui")
    if (response.ok) {
      const { stargazers_count } = await response.json()
      cacheLife("hours")
      return stargazers_count
    }
  } catch {}
  cacheLife("minutes")
  return null
}

/**
 * Count for the link in the header. It is not read in the header itself because
 * that would make every page expire with it.
 */
export async function GET() {
  return Response.json({ stars: await getStars() })
}
