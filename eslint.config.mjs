import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

import importPlugin from "eslint-plugin-import";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            {
              target: "./src/components/atoms",
              from: "./src/components/molecules",
              message: "Atoms cannot import Molecules",
            },
            {
              target: "./src/components/atoms",
              from: "./src/components/organisms",
              message: "Atoms cannot import Organisms",
            },
            {
              target: "./src/components/molecules",
              from: "./src/components/organisms",
              message: "Molecules cannot import Organisms",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
