import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['.react-router', 'build', 'src/components/ui']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
        },
    },
    {
        files: ['src/routes/**/*.tsx'],
        rules: {
            'react-refresh/only-export-components': ['error', {
                allowConstantExport: true,
                allowExportNames: ['clientLoader', 'clientAction', 'loader', 'action', 'meta', 'links', 'handle'],
            }]
        }
    }
])
