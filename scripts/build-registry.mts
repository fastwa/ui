import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { registrySchema, type RegistryItem } from "shadcn/schema"

import { registry } from "../src/registry/fastwa/registry.ts"

/**
 * Builds the registry, the same way shadcn/ui builds its own. `dev` and `build` run it first.
 *
 * Source of truth:
 * - src/registry/fastwa/registry.ts, and the _registry.ts of ui, blocks and lib
 * - src/content/docs/components/*.mdx, for titles and descriptions
 * - scripts/registry/theme.json, for the theme
 *
 * Outputs:
 * - public/r/*, through `shadcn build`
 *
 * 1. Complete the items: files, titles and dependencies.
 * 2. Check them: the schema, and that no component was left out.
 * 3. Write a temporary registry.json, run `shadcn build` on it and delete it.
 */
const ROOT = "src/registry/fastwa"
const OUTPUT = "public/r"
const TEMP = "registry-fastwa.json"
const NAMESPACE = "@fastwa"

type File = NonNullable<RegistryItem["files"]>[number]

const read = (file: string) => fs.readFileSync(file, "utf8")
const unique = (names: string[]) => [...new Set(names)]
const matches = (code: string, pattern: RegExp) =>
  [...code.matchAll(pattern)].map((m) => m[1])
/** Paths are written relative to the registry, except for files in `public`. */
const resolve = (file: File): File => ({
  ...file,
  path: file.path.startsWith("public/") ? file.path : `${ROOT}/${file.path}`,
})

/** Title and description of the component's page. */
function frontmatter(name: string) {
  const file = `src/content/docs/components/${name}.mdx`
  const head = read(file).match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ""
  const field = (key: string) => {
    const value = head.match(new RegExp(`^${key}: *(.*)$`, "m"))?.[1]
    if (!value) throw new Error(`${file} needs a ${key} in its frontmatter`)
    return value.replace(/^"(.*)"$/, "$1").replace(/\\"/g, '"')
  }
  return { title: field("title"), description: field("description") }
}

/**
 * Every file of the block, installed together in components/<name>. They import
 * each other with relative paths: the shadcn CLI rewrites "@/" imports by file
 * name and would mix up two blocks that both have a `data` file.
 */
function blockFiles(name: string): File[] {
  const main = `${name}.tsx`
  return fs
    .readdirSync(`${ROOT}/blocks/${name}`)
    .filter((f) => f !== "page.tsx")
    .sort(
      (a, b) => Number(b === main) - Number(a === main) || a.localeCompare(b)
    )
    .map((f) => ({
      path: `blocks/${name}/${f}`,
      type: "registry:component",
      target: `components/${name}/${f}`,
    }))
}

/** Dependencies follow the imports, so they cannot drift. */
function dependencies({ type, files }: RegistryItem & { files: File[] }) {
  const code = files
    .filter((f) => f.path.endsWith(".tsx"))
    .map((f) => read(f.path))
    .join("\n")
  const own = new Set(files.map((f) => f.path.replace(/\.tsx?$/, "")))
  return {
    dependencies: unique(
      matches(code, /from "((?:@[^/"]+\/)?[^"./@][^"/]*)[^"]*"/g).filter(
        (p) => !["react", "react-dom", "next"].includes(p)
      )
    ).sort(),
    registryDependencies: unique([
      ...(type === "registry:lib" ? [] : ["utils", `${NAMESPACE}/theme`]),
      ...matches(code, /"@\/components\/ui\/([\w-]+)"/g).sort(),
      ...matches(code, /"@\/registry\/fastwa\/ui\/([\w-]+)"/g)
        .filter((n) => !own.has(`${ROOT}/ui/${n}`))
        .map((n) => `${NAMESPACE}/${n}`)
        .sort(),
      ...(code.includes('"@/registry/fastwa/lib/icons"')
        ? [`${NAMESPACE}/icons`]
        : []),
    ]),
  }
}

function complete(item: RegistryItem): RegistryItem {
  if (item.type === "registry:theme")
    return { ...item, cssVars: JSON.parse(read("scripts/registry/theme.json")) }
  const files = [
    ...(item.files ?? []),
    ...(item.type === "registry:block" ? blockFiles(item.name) : []),
  ].map(resolve)
  return {
    ...item,
    ...(!item.title && frontmatter(item.name)),
    files,
    ...dependencies({ ...item, files }),
  } as RegistryItem
}

/** Icons of the published components and their examples. Every set needs all of them. */
function usedIcons(items: RegistryItem[]) {
  const published = items
    .filter((i) => i.type !== "registry:lib")
    .flatMap((i) => i.files ?? [])
    .map((f) => f.path)
  const examples = fs
    .readdirSync("src/examples")
    .map((f) => `src/examples/${f}`)
  const code = [...published, ...examples]
    .filter((f) => f.endsWith(".tsx"))
    .map(read)
    .join("\n")
  return unique(
    matches(
      code,
      /import \{([^}]*)\} from "@\/registry\/fastwa\/lib\/icons"/g
    ).flatMap((names) => names.match(/Ic\w+/g) ?? [])
  ).filter((name) => name !== "IconProps")
}

function check(items: RegistryItem[]) {
  const result = registrySchema.safeParse({ ...registry, items })
  if (!result.success)
    throw new Error(
      `Invalid registry:\n${result.error.issues.map(({ path: [, index, ...rest], message }) => `  ${items[Number(index)]?.name ?? "registry"} ${rest.join(".")}: ${message}`).join("\n")}`
    )

  const names = new Set(items.map((i) => i.name))
  const published = new Set(
    items.flatMap((i) => i.files ?? []).map((f) => f.path)
  )
  const problems = [
    ...fs
      .readdirSync(`${ROOT}/ui`)
      .filter((f) => !f.startsWith("_") && !published.has(`${ROOT}/ui/${f}`))
      .map((f) => `ui/${f} is not in ui/_registry.ts`),
    ...items.flatMap((i) =>
      (i.registryDependencies ?? [])
        .filter(
          (d) =>
            d.startsWith(`${NAMESPACE}/`) &&
            !names.has(d.slice(NAMESPACE.length + 1))
        )
        .map((d) => `${i.name} needs ${d}, which does not exist`)
    ),
  ]
  for (const file of ["lib/icons.tsx", "lucide/lib/icons.tsx"]) {
    const code = read(`${ROOT}/${file}`)
    const exported = new Set([
      ...matches(code, /^export const (Ic\w+)/gm),
      ...matches(code, /^ {2}\w+ as (Ic\w+),/gm),
    ])
    for (const name of usedIcons(items))
      if (!exported.has(name)) problems.push(`${file} has no ${name}`)
  }
  if (problems.length)
    throw new Error(`Invalid registry:\n  ${problems.join("\n  ")}`)
}

function build(items: RegistryItem[]) {
  fs.writeFileSync(
    TEMP,
    JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema/registry.json",
        ...registry,
        items,
      },
      null,
      2
    )
  )
  try {
    const cli = path.resolve("node_modules/shadcn/dist/index.js")
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [cli, "build", TEMP, "--output", OUTPUT],
      { encoding: "utf8" }
    )
    if (status !== 0)
      throw new Error(`shadcn build failed:\n${stdout}${stderr}`)
  } finally {
    fs.rmSync(TEMP, { force: true })
  }
  // Left over from items that no longer exist. The rest is overwritten in place: the docs read it while `dev` runs.
  const current = new Set([
    "registry.json",
    ...items.map((i) => `${i.name}.json`),
  ])
  for (const file of fs.readdirSync(OUTPUT))
    if (!current.has(file)) fs.rmSync(path.join(OUTPUT, file))
}

try {
  const items = registry.items.map(complete)
  check(items)
  build(items)
  console.log(`✔ ${items.length} registry items in ${OUTPUT}`)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
