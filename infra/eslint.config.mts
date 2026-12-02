import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

    plugins: {
      js,
    },

    extends: ["js/recommended"],

    languageOptions: { globals: globals.browser },
  },

  tseslint.configs.recommended,

  // Отключает правила форматирования, конфликтующие с Prettier.
  // Стоит до блока @stylistic, поэтому нужные нам правила не затрагивает.
  eslintConfigPrettier,

  {
    plugins: {
      "@stylistic": stylistic,
    },

    rules: {
      eqeqeq: "off",
      "no-unused-vars": "error",
      "prefer-const": ["error", { ignoreReadBeforeAssign: true }],

      // Правила @stylistic: их Prettier не форматирует, поэтому конфликтов нет.
      "@stylistic/indent-binary-ops": "error",
      "@stylistic/lines-between-class-members": [
        "error",
        "always",
        { exceptAfterSingleLine: true },
      ],
      "@stylistic/member-delimiter-style": "error",
      "@stylistic/no-floating-decimal": "error",
      "@stylistic/no-tabs": "error",
      "@stylistic/no-whitespace-before-property": "error",
      "@stylistic/quote-props": ["error", "as-needed"],
      "@stylistic/type-annotation-spacing": "error",
      "@stylistic/type-generic-spacing": "error",
      "@stylistic/type-named-tuple-spacing": "error",
    },
  },
]);
