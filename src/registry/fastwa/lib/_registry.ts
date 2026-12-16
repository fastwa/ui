import type { RegistryItem } from "shadcn/schema"

/**
 * The icons of every component, as `lib/icons.tsx`. Both items install the same
 * file with the same names: the one you add is the set you get.
 */
export const lib: RegistryItem[] = [
  {
    name: "icons",
    type: "registry:lib",
    files: [{ path: "lib/icons.tsx", type: "registry:lib" }],
  },
  {
    name: "icons-lucide",
    type: "registry:lib",
    title: "Icons (Lucide)",
    description:
      "The icons of the components drawn by Lucide, in place of the WhatsApp Web set.",
    files: [{ path: "lucide/lib/icons.tsx", type: "registry:lib" }],
  },
]
