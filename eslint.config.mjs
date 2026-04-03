import { defineConfig, globalIgnores } from "eslint/config";
import { FlatCompat } from "@eslint/eslintrc";
import path from "path";
import { fileURLToPath } from "url";
import unicorn from "eslint-plugin-unicorn";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = defineConfig([
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "components/**",
  ]),
  {
    plugins: {
      unicorn,
    },
    rules: {
      "@react-eslint/no-children-prop":"off",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "react/no-unstable-nested-components": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unnecessary-condition": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "import/no-default-export": "off",
      "no-console": "warn",
      "no-unused-vars": "warn",
      "no-param-reassign": "off",
      "dot-notation": "off",
      "require-await": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "react/jsx-sort-props": "off",
      "import/order": "off",
      "react/jsx-no-leaked-render": "off",
      "unicorn/filename-case": ["error", { cases: { kebabCase: true } }],
      "@typescript-eslint/consistent-type-imports": ["error"],
      "import/no-extraneous-dependencies": "off",
      "import/no-named-as-default": "off",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/no-misused-promises": "off",
      "@typescript-eslint/unbound-method": "off",
      "react/no-unescaped-entities": "off",
      "@typescript-eslint/naming-convention": [
        "warn",
        {
          selector: "enumMember",
          format: ["PascalCase", "UPPER_CASE"],
          leadingUnderscore: "forbid",
          trailingUnderscore: "forbid",
        },
        {
          selector: "function",
          format: ["camelCase", "PascalCase"],
          leadingUnderscore: "forbid",
          trailingUnderscore: "forbid",
        },
      ],
    },
  },
]);

export default eslintConfig;
