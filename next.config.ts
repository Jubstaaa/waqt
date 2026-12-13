import type { NextConfig } from 'next'

import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig: NextConfig = {
    experimental: {
        optimizeCss: true,
    },
    images: {
        unoptimized: true,
    },
    output: 'export',
    poweredByHeader: false,
    productionBrowserSourceMaps: true,
    trailingSlash: true,
}

export default withNextIntl(nextConfig)
