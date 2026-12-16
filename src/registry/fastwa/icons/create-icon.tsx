import * as React from "react"

/**
 * Base of the web client's icons: a 24px glyph drawn with
 * currentColor, hidden from assistive technology unless it has an aria-label.
 */
type IconNode =
  string | [tag: string, props: Record<string, unknown>, children?: IconNode[]]
export type IconProps = React.ComponentProps<"svg">

const render = (node: IconNode, key: number): React.ReactNode =>
  typeof node === "string"
    ? node
    : React.createElement(
        node[0],
        { key, ...node[1] },
        ...(node[2] ?? []).map(render)
      )

export function createIcon(
  name: string,
  viewBox: string,
  body: string | IconNode[]
) {
  const content =
    typeof body === "string" ? <path d={body} /> : body.map(render)
  function Icon(props: IconProps) {
    return (
      <svg
        data-icon={name}
        viewBox={viewBox}
        width={24}
        height={24}
        fill="currentColor"
        aria-hidden={props["aria-label"] ? undefined : true}
        role={props["aria-label"] ? "img" : undefined}
        {...props}
      >
        {content}
      </svg>
    )
  }
  Icon.displayName = name
  return Icon
}
