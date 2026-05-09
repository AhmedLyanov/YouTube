import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

import boundaries from "eslint-plugin-boundaries";
import importPlugin from "eslint-plugin-import";

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    plugins: {
      boundaries,
      import: importPlugin,
    },

    settings: {
      "boundaries/elements": [
        { type: "app", pattern: "src/app/*" },
        { type: "processes", pattern: "src/processes/*" },
        { type: "pages", pattern: "src/pages/*" },
        { type: "widgets", pattern: "src/widgets/*" },
        { type: "features", pattern: "src/features/*" },
        { type: "entities", pattern: "src/entities/*" },
        { type: "shared", pattern: "src/shared/*" },
      ],
    },

    rules: {
      /**
       * FSD IMPORT RULES
       */

      "import/no-internal-modules": [
        "error",
        {
          allow: [
            "**/app/**",
            "**/shared/**",
            "**/entities/**",
            "**/features/**",
            "**/widgets/**",
            "**/pages/**",
          ],
        },
      ],

      /**
       * FSD LAYERS RULES
       */

      "boundaries/element-types": [
        "error",
        {
          default: "disallow",
          rules: [
            {
              from: "app",
              allow: [
                "processes",
                "pages",
                "widgets",
                "features",
                "entities",
                "shared",
              ],
            },

            {
              from: "processes",
              allow: [
                "pages",
                "widgets",
                "features",
                "entities",
                "shared",
              ],
            },

            {
              from: "pages",
              allow: [
                "widgets",
                "features",
                "entities",
                "shared",
              ],
            },

            {
              from: "widgets",
              allow: ["features", "entities", "shared"],
            },

            {
              from: "features",
              allow: ["entities", "shared"],
            },

            {
              from: "entities",
              allow: ["shared"],
            },

            {
              from: "shared",
              allow: ["shared"],
            },
          ],
        },
      ],

      /**
       * IMPORT ORDER
       */

      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling", "index"],
          ],

          alphabetize: {
            order: "asc",
          },

          "newlines-between": "always",
        },
      ],
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);