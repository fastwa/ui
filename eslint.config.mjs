import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Components of the kit are controlled: state lives in the parent, or in a
    // `use*` hook that the parent calls. See "Components" in AGENTS.md.
    files: ["src/registry/fastwa/ui/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "FunctionDeclaration[id.name=/^[A-Z]/] CallExpression[callee.property.name=/^(useState|useReducer|useSyncExternalStore)$/]",
          message:
            "Kit components hold no state: take it as props, or move it to a use* hook for the parent to call.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
])

export default eslintConfig
