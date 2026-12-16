import fs from "node:fs"
import ts from "typescript"

/**
 * Components people can adapt: one whose root is a single button or link takes
 * `asChild`, and a text field never hides its props inside another component.
 */
const ROOT = "src/registry/fastwa/ui"

/** The button is bound to an item or a value of its parent, so another element makes no sense. */
const NO_AS_CHILD = new Set([
  "ChatSearchResult",
  "ContactPickerItem",
  "GifPickerItem",
  "MediaComposerSend",
  "VideoPlaybackSpeedButton",
])
/** File and range fields that the component drives itself. */
const OWN_FIELDS = new Set([
  "FlowMediaPicker",
  "MediaComposerAddFile",
  "PipSharedVideoPlayer",
])

const problems = []
let checked = 0
for (const file of fs.readdirSync(ROOT)) {
  if (!file.endsWith(".tsx")) continue
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(`${ROOT}/${file}`, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const exported = new Set(
    source.statements
      .filter((s) => ts.isExportDeclaration(s) && s.exportClause)
      .flatMap((s) => s.exportClause.elements.map((e) => e.name.text))
  )
  for (const fn of source.statements) {
    if (!ts.isFunctionDeclaration(fn) || !exported.has(fn.name?.text)) continue
    const name = fn.name.text
    if (!/^[A-Z]/.test(name)) continue
    checked++
    const elements = []
    const visit = (node) => {
      const element = ts.isJsxElement(node)
        ? node.openingElement
        : ts.isJsxSelfClosingElement(node) && node
      if (element)
        elements.push({
          tag: element.tagName.getText(),
          spread: element.attributes.properties.some(ts.isJsxSpreadAttribute),
        })
      ts.forEachChild(node, visit)
    }
    visit(fn.body)
    const returned = fn.body.statements.findLast(ts.isReturnStatement)
    const jsx = returned?.expression && ts.skipParentheses(returned.expression)
    const root =
      jsx && ts.isJsxElement(jsx)
        ? jsx.openingElement.tagName.getText()
        : jsx && ts.isJsxSelfClosingElement(jsx) && jsx.tagName.getText()
    if ((root === "button" || root === "a") && !NO_AS_CHILD.has(name))
      problems.push(`${file}: ${name} is a <${root}> without asChild`)
    const field = elements.find(
      (e) => /^(input|textarea|select)$/.test(e.tag) && !e.spread
    )
    if (field && !OWN_FIELDS.has(name))
      problems.push(
        `${file}: ${name} hides the props of its <${field.tag}>; make it a part`
      )
  }
}

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`${checked} components OK`)
