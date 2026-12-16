import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * WDS spinner: the svg rotates every 2s while the arc dash grows and
 * shrinks every 1.5s (viewBox 50, r 20). Pass `progress` (0-100) for a
 * determinate ring.
 */
function Spinner({
  className,
  size = 24,
  strokeWidth = 4,
  progress,
  track = false,
  ...props
}: React.ComponentProps<"svg"> & {
  size?: number
  strokeWidth?: number
  progress?: number
  /** Show the faint full circle behind the arc. */
  track?: boolean
}) {
  const circumference = Math.ceil(2 * 20 * Math.PI)
  const determinate = progress != null

  return (
    <svg
      role={determinate ? "progressbar" : "status"}
      aria-label={determinate ? undefined : "Loading"}
      aria-valuenow={determinate ? Math.round(progress) : undefined}
      aria-valuemin={determinate ? 0 : undefined}
      aria-valuemax={determinate ? 100 : undefined}
      data-slot="spinner"
      width={size}
      height={size}
      viewBox="0 0 50 50"
      className={cn(
        "shrink-0 text-primary",
        !determinate && "animate-[wa-spinner-rotate_2s_linear_infinite]",
        className
      )}
      {...props}
    >
      {(track || determinate) && (
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.15}
          strokeWidth={strokeWidth}
        />
      )}
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={cn(
          determinate
            ? "origin-center -rotate-90 transition-[stroke-dashoffset] duration-300"
            : "animate-[wa-spinner-dash_1.5s_ease-in-out_infinite]"
        )}
        style={
          determinate
            ? {
                strokeDasharray: `${circumference} ${circumference}`,
                strokeDashoffset:
                  circumference -
                  (Math.min(100, Math.max(0, progress)) / 100) * circumference,
              }
            : { strokeDasharray: "1, 150" }
        }
      />
    </svg>
  )
}

export { Spinner }
