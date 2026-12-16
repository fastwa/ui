import { valueToEstree } from "estree-util-value-to-estree"
import type { Root } from "hast"
import { toString } from "hast-util-to-string"
import type {} from "mdast-util-mdx"
import { visit } from "unist-util-visit"

/**
 * Exports the h2 and h3 of an MDX file as `toc`, for "On This Page". It runs
 * when the file is compiled, after rehype-slug has given the headings their ids.
 */
export default function rehypeToc() {
  return (tree: Root) => {
    const toc: { id: string; title: string; depth: number }[] = []
    visit(tree, "element", (node) => {
      if (node.tagName === "h2" || node.tagName === "h3") {
        toc.push({
          id: String(node.properties.id),
          title: toString(node).trim(),
          depth: Number(node.tagName[1]),
        })
      }
    })
    tree.children.unshift({
      type: "mdxjsEsm",
      value: "",
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExportNamedDeclaration",
              specifiers: [],
              attributes: [],
              declaration: {
                type: "VariableDeclaration",
                kind: "const",
                declarations: [
                  {
                    type: "VariableDeclarator",
                    id: { type: "Identifier", name: "toc" },
                    init: valueToEstree(toc),
                  },
                ],
              },
            },
          ],
        },
      },
    })
  }
}
