import { next } from '@jubstaaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['worker/worker-configuration.d.ts']),
    ...next({ tsconfigRootDir: import.meta.dirname }),
])
