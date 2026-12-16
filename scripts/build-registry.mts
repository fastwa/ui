import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { registrySchema, type RegistryItem } from "shadcn/schema"

import { registry } from "../src/registry/fastwa/registry.ts"

/**
 * Builds the registry, the same way shadcn/ui builds its own. `dev` and `build` run it first.
 *
 * Source of truth:
 * - src/registry/fastwa/registry.ts, ui/_registry.ts and blocks/_registry.ts
 * - src/content/docs/components/*.mdx, for titles and descriptions
 * - scripts/registry/theme.json, for the theme
 *
 * Outputs:
 * - public/r/*, through `shadcn build`
 * - src/registry/fastwa/icons/index.tsx
 *
 * 1. Complete the items: files, titles, dependencies, and one item per icon.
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

/** One item per icon (`@fastwa/ic-search`), and `@fastwa/icons` for the whole set behind an index. */
function iconItems(): RegistryItem[] {
  const names = fs
    .readdirSync(`${ROOT}/icons`)
    .filter((f) => /^ic-.*\.tsx$/.test(f))
    .map((f) => f.slice(0, -4))
    .sort()
  const exported = new Map(
    names.map((n) => [
      n,
      matches(read(`${ROOT}/icons/${n}.tsx`), /export const (\w+)/g)[0],
    ])
  )
  const file = (name: string): File => ({
    path: `icons/${name}.tsx`,
    type: "registry:ui",
    target: `components/icons/${name}.tsx`,
  })

  const index = names.map(
    (n) => `export { ${exported.get(n)} } from "@/registry/fastwa/icons/${n}"`
  )
  index.push(
    'export type { IconProps } from "@/registry/fastwa/icons/create-icon"'
  )
  fs.writeFileSync(`${ROOT}/icons/index.tsx`, `${index.join("\n")}\n`)

  return [
    {
      name: "icons",
      type: "registry:ui",
      files: ["index", "create-icon", ...names].map(file),
    },
    ...names.map((n): RegistryItem => ({
      name: n,
      type: "registry:ui",
      title: exported.get(n),
      description: `${exported.get(n)} from the WhatsApp Web icon set.`,
      files: [file(n), file("create-icon")],
    })),
  ]
}

/** Dependencies follow the imports, so they cannot drift. */
function dependencies({ name, files }: RegistryItem & { files: File[] }) {
  const code = files
    .filter((f) => f.path.endsWith(".tsx"))
    .map((f) => read(f.path))
    .join("\n")
  const own = new Set(files.map((f) => f.path.replace(/\.tsx?$/, "")))
  const isIcon = name === "icons" || name.startsWith("ic-")
  return {
    dependencies: unique(
      matches(code, /from "((?:@[^/"]+\/)?[^"./@][^"/]*)[^"]*"/g).filter(
        (p) => !["react", "react-dom", "next"].includes(p)
      )
    ).sort(),
    registryDependencies: unique([
      ...(name.startsWith("ic-") ? [] : ["utils", `${NAMESPACE}/theme`]),
      ...matches(code, /"@\/components\/ui\/([\w-]+)"/g).sort(),
      ...matches(code, /"@\/registry\/fastwa\/ui\/([\w-]+)"/g)
        .filter((n) => !own.has(`${ROOT}/ui/${n}`))
        .map((n) => `${NAMESPACE}/${n}`)
        .sort(),
      ...(isIcon
        ? []
        : matches(code, /"@\/registry\/fastwa\/icons\/(ic-[\w-]+)"/g)
            .map((n) => `${NAMESPACE}/${n}`)
            .sort()),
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
  const items = [...registry.items, ...iconItems()].map(complete)
  check(items)
  build(items)
  console.log(`✔ ${items.length} registry items in ${OUTPUT}`)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
