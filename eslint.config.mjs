import { fileURLToPath } from 'url';
import path from 'path';
import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import nextPlugin from '@next/eslint-plugin-next';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tsFiles = ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'];

const tsConfigs = tseslint.configs['flat/recommended-type-checked'].map(
  (config) => ({
    ...config,
    files: config.files ?? tsFiles,
    languageOptions: {
      ...config.languageOptions,
      parser: tsParser,
      parserOptions: {
        ...config.languageOptions?.parserOptions,
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      ...config.plugins,
      '@typescript-eslint': tseslint,
    },
  }),
);

export default [
  js.configs.recommended,
  ...tsConfigs,
  {
    name: 'next/core-web-vitals',
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: nextPlugin.configs['core-web-vitals'].rules,
  },
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      '.source/**',
      'build/**',
      'next-env.d.ts',
    ],
  },
];
