/**
 * Type checks the examples of src/content/docs/components, so the docs can't
 * drift from the components. In each file, an `import` fence applies to the
 * fences after it; a fence is statements, then JSX from the first line that
 * starts with "<". Names that an example leaves to the reader (`send`, `gifs`…)
 * are declared as `any`.
 */
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const ROOT = "src/content/docs/components"
const config = ts.parseJsonConfigFileContent(
  ts.readConfigFile("tsconfig.json", ts.sys.readFile).config,
  ts.sys,
  process.cwd()
)
const virtual = new Map()

for (const file of fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith(".mdx") && f !== "index.mdx")) {
  let imports = ""
  ;[
    ...fs
      .readFileSync(`${ROOT}/${file}`, "utf8")
      .matchAll(/^```tsx\n([\s\S]*?)^```$/gm),
  ].forEach(([, code], i) => {
    if (code.startsWith("import ")) return (imports = code)
    const at = code.search(/^</m)
    const statements = at < 0 ? code : code.slice(0, at)
    const jsx = at < 0 ? "null" : `<>${code.slice(at)}</>`
    const local = imports
      .replaceAll("@/components/ui/", "@/registry/fastwa/ui/")
      .replaceAll("@/components/icons", "@/registry/fastwa/icons")
    virtual.set(path.resolve(`src/__docs__/${file}-${i}.tsx`), {
      file,
      code,
      text: `${local}\nexport function Example() {\n${statements}\nreturn ${jsx}\n}\n`,
    })
  })
}

const host = ts.createCompilerHost(config.options)
const { getSourceFile, fileExists, readFile } = host
host.fileExists = (f) => virtual.has(f) || fileExists(f)
host.readFile = (f) => virtual.get(f)?.text ?? readFile(f)
host.getSourceFile = (f, ...rest) =>
  virtual.has(f)
    ? ts.createSourceFile(f, virtual.get(f).text, rest[0], true)
    : getSourceFile(f, ...rest)
const program = ts.createProgram(
  [...virtual.keys(), path.resolve("next-env.d.ts")],
  { ...config.options, noEmit: true, incremental: false },
  host
)

// Cannot find name: left to the reader. A missing component or hook is a real mistake.
const UNKNOWN_NAME = [2304, 2552, 18004]
const PLACEHOLDERS = ["PdfPage"]
const left = (d) => {
  const name =
    UNKNOWN_NAME.includes(d.code) &&
    ts.flattenDiagnosticMessageText(d.messageText, " ").match(/'(\w+)'/)?.[1]
  return (
    !!name &&
    (PLACEHOLDERS.includes(name) || !/^([A-Z]|use[A-Z]|set[A-Z])/.test(name))
  )
}
let problems = 0
for (const [name, { file }] of virtual) {
  for (const d of program
    .getSemanticDiagnostics(program.getSourceFile(name))
    .concat(program.getSyntacticDiagnostics(program.getSourceFile(name)))) {
    if (left(d)) continue
    problems++
    const { line } = d.file.getLineAndCharacterOfPosition(d.start)
    console.error(
      `${ROOT}/${file}: ${ts.flattenDiagnosticMessageText(d.messageText, " ").slice(0, 300)}\n    ${d.file.text.split("\n")[line].trim()}`
    )
  }
}
console.log(problems ? `${problems} problems` : `${virtual.size} examples OK`)
process.exit(problems ? 1 : 0)
