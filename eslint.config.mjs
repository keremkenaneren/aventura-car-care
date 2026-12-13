import babelParser from "@babel/eslint-parser";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
  {
    ignores: ["**/.next/**", "**/node_modules/**", "next-env.d.ts"],
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,tsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        sourceType: "module",
        ecmaVersion: "latest",
        babelOptions: {
          parserOpts: {
            plugins: ["typescript", "jsx"],
          },
        },
      },
    },
    plugins: {
      "jsx-a11y": jsxA11y,
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      "no-debugger": "error",
      "no-unreachable": "error",
    },
  },
];
