import { includeIgnoreFile } from '@eslint/compat'
import css from '@eslint/css'
import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import pluginReact from 'eslint-plugin-react'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tseslint from 'typescript-eslint'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const gitignorePath = path.resolve(__dirname, '.gitignore')

export default defineConfig([
    includeIgnoreFile(gitignorePath),
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } }
    },
    {
        files: ['**/*.{ts,tsx}'],
        extends: [tseslint.configs.recommended],
        rules: {
            '@typescript-eslint/no-require-imports': 'off' // Docusaurus uses require() for static assets
        }
    },
    {
        files: ['**/*.{jsx,tsx}'],
        ...pluginReact.configs.flat.recommended,
        settings: { react: { version: 'detect' } },
        rules: {
            'react/react-in-jsx-scope': 'off'
        }
    },
    {
        files: ['**/*.json'],
        ignores: ['package-lock.json', 'tsconfig.json'],
        plugins: { json },
        language: 'json/json',
        extends: ['json/recommended']
    },
    {
        files: ['**/tsconfig.json', '**/*.jsonc'],
        plugins: { json },
        language: 'json/jsonc',
        extends: ['json/recommended']
    },
    {
        files: ['**/*.md'],
        plugins: { markdown },
        language: 'markdown/gfm',
        extends: ['markdown/recommended'],
        rules: { 'markdown/no-missing-label-refs': 'off' }
    },
    {
        files: ['**/*.css'],
        plugins: { css },
        language: 'css/css',
        extends: ['css/recommended'],
        rules: {
            'css/no-invalid-properties': 'off', // Docusaurus uses custom CSS variables
            'css/no-important': 'off'
        }
    }
])
