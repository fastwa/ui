import fs from "node:fs"
import path from "node:path"

/**
 * Keeps scripts/registry/sources.json (component -> modules of the web client it was ported
 * from) in step with the code, and those module names out of the files people install.
 */
const ROOT = "src/registry/fastwa"
const INTERNAL =
  /\b(?:use)?(?:WAWeb|WAFlows|WASmax|WAVoip|WDS)[A-Z]\w*|\bwds-ic-[\w-]+/
const problems = []

const { components } = JSON.parse(
  fs.readFileSync("scripts/registry/sources.json", "utf8")
)
for (const [file, entries] of Object.entries(components)) {
  const full = path.join(ROOT, file)
  if (!fs.existsSync(full)) {
    problems.push(`scripts/registry/sources.json: ${file} does not exist`)
    continue
  }
  const code = fs.readFileSync(full, "utf8")
  for (const name of Object.keys(entries)) {
    if (!new RegExp(`\\b${name}\\b`).test(code))
      problems.push(`scripts/registry/sources.json: ${name} is not in ${file}`)
  }
}

for (const dir of [ROOT, "src/content"]) {
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (!/\.(tsx?|mdx)$/.test(file)) continue
    fs.readFileSync(path.join(dir, file), "utf8")
      .split("\n")
      .forEach((line, i) => {
        const name = line.match(INTERNAL)?.[0]
        if (name)
          problems.push(
            `${path.join(dir, file)}:${i + 1}: ${name} belongs in scripts/registry/sources.json`
          )
      })
  }
}

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(
  `${Object.keys(components).length} files in scripts/registry/sources.json OK`
)
