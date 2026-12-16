import type { Registry, RegistryItem } from "shadcn/schema"

import { blocks } from "./blocks/_registry.ts"
import { lib } from "./lib/_registry.ts"
import { ui } from "./ui/_registry.ts"

/** Colors, radii and shadows come from `scripts/registry/theme.json`. */
const theme: RegistryItem = {
  name: "theme",
  type: "registry:theme",
  title: "Fastwa Theme",
  description:
    "WhatsApp Design System (WDS) tokens: light/dark colors, avatar palette, shadows and easing, mapped to shadcn CSS variables plus wa-* extras.",
  dependencies: ["tw-animate-css"],
  css: {
    '@import "tw-animate-css"': {},
    "@layer base": {
      ":root": { "color-scheme": "light" },
      ".dark": { "color-scheme": "dark" },
      body: { "-webkit-font-smoothing": "antialiased" },
      "*": {
        "scrollbar-width": "thin",
        "scrollbar-color": "rgb(0 0 0 / 0.2) transparent",
      },
      ".dark *": { "scrollbar-color": "rgb(255 255 255 / 0.16) transparent" },
      "*::-webkit-scrollbar": { width: "6px", height: "6px" },
      "*::-webkit-scrollbar-thumb": { "background-color": "rgb(0 0 0 / 0.2)" },
      ".dark *::-webkit-scrollbar-thumb": {
        "background-color": "rgb(255 255 255 / 0.16)",
      },
      "*::-webkit-scrollbar-track": { "background-color": "transparent" },
    },
    "@keyframes wa-spinner-rotate": { to: { transform: "rotate(360deg)" } },
    "@keyframes wa-spinner-dash": {
      "0%": { "stroke-dasharray": "1, 150", "stroke-dashoffset": "0" },
      "50%": { "stroke-dasharray": "90, 150", "stroke-dashoffset": "-35" },
      "100%": { "stroke-dasharray": "90, 150", "stroke-dashoffset": "-124" },
    },
    "@keyframes wa-typing": {
      "0%, 69%, 100%": { transform: "translateY(0)" },
      "11%": { transform: "translateY(-2.44px)" },
      "34%": { transform: "translateY(0.61px) scale(1.14)" },
      "51%": { transform: "translateY(-1.22px)" },
    },
    "@keyframes wa-logo-breathe": {
      "0%, 100%": { transform: "scale(1)" },
      "50%": { transform: "scale(1.04)" },
    },
    "@keyframes wa-logo-shimmer": {
      from: { "inset-inline-start": "calc(50% - 180px)" },
      to: { "inset-inline-start": "calc(50% - 36px)" },
    },
    "@keyframes wa-pulse-ring": {
      "0%": { transform: "scale(1)", opacity: "0.6" },
      "100%": { transform: "scale(1.6)", opacity: "0" },
    },
    "@keyframes wa-progress-fill": {
      from: { transform: "scaleX(0)" },
      to: { transform: "scaleX(1)" },
    },
    "@keyframes wa-progress-indeterminate": {
      "0%": { transform: "translateX(-100%)" },
      "100%": { transform: "translateX(300%)" },
    },
  },
}

/** What `npm run registry:build` publishes. */
export const registry: Registry = {
  name: "fastwa",
  homepage: "https://ui.fastwa.org",
  items: [theme, ...lib, ...ui, ...blocks],
}
