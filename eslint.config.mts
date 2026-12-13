import { next } from '@jubstaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['i18n/waqt-api.ts', 'worker/worker-configuration.d.ts']),
    ...next({
        generated: ['components/ui/**'],
        tsconfigRootDir: import.meta.dirname,
    }),
])
