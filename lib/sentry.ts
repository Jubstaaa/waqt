import type { init } from '@sentry/nextjs'

import { sentryBrowserOptions } from '@jubstaa/config/sentry'

const DISABLED_INTEGRATIONS = new Set([
    'BrowserSession',
    'NextjsClientStackFrameNormalization',
])

export const sentryOptions = {
    ...sentryBrowserOptions,
    environment: process.env.NODE_ENV,
    integrations: integrations =>
        integrations.filter(({ name }) => !DISABLED_INTEGRATIONS.has(name)),
    release: process.env.NEXT_PUBLIC_RELEASE_ID,
} satisfies Parameters<typeof init>[0]

export function reportError(error: unknown): void {
    void import('@sentry/nextjs').then(({ captureException }) =>
        captureException(error)
    )
}
