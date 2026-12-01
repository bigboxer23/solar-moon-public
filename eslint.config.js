import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tailwindcss from 'eslint-plugin-tailwindcss';

export default [
  {
    ignores: [
      'build/**',
      'node_modules/**',
      'coverage/**',
      '*.config.js',
      'public/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': tseslint,
      react,
      prettier,
      'simple-import-sort': simpleImportSort,
      import: importPlugin,
      tailwindcss,
    },
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.eslint.json',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
      tailwindcss: {
        cssConfigPath: './src/styles/tailwind.css',
      },
    },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...tailwindcss.configs.recommended.rules,

      // TypeScript
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      'no-unused-vars': 'off',
      'no-undef': 'off', // TypeScript handles this

      'sort-vars': 'error',
      'no-irregular-whitespace': 'off',
      'react/jsx-sort-props': ['error'],
      'react/prop-types': 0,
      'prettier/prettier': 'error',
      'react/jsx-curly-brace-presence': [
        'error',
        { props: 'never', children: 'ignore', propElementValues: 'always' },
      ],
      'tailwindcss/no-custom-classname': 0,
      'import/first': 'error',
      'import/no-duplicates': 'error',
      'import/newline-after-import': 'error',
      'simple-import-sort/imports': 'error',

      // Syntax preferences (matches solar-moon-frontend)
      'prefer-template': 'error',
      'prefer-destructuring': 'error',
      'prefer-arrow-callback': 'error',
      'no-iterator': 'error',
      'no-restricted-syntax': 'error',
      'prefer-const': 'error',
      'no-unneeded-ternary': 'error',
      'no-nested-ternary': 'error',
      'spaced-comment': ['error', 'always', { markers: ['/'] }],
      'no-new-wrappers': 'error',
      camelcase: 'error',
      'no-restricted-globals': 'error',
    },
  },
  prettierConfig,
];
