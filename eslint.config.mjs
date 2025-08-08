import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Приклад вимкнення певних правил
      "no-console": "off",
      "react/react-in-jsx-scope": "off",
       "@typescript-eslint/no-explicit-any": "off", // для Next.js не потрібен import React
      // Додай свої правила, які заважають:
      // "some-rule": "warn" або "off"
    },
  },
];

export default eslintConfig;
