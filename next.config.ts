import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// TODO: Don't forget to add images for ja, ko, nb, ps, sv, th
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // A static export has no image optimizer; Caddy serves the files as-is.
    unoptimized: true,
  },
  // Security headers used to live in `headers()`, which a static export cannot
  // emit. They are set on the Caddy block for waqt.haccoo.dev instead.
  experimental: {
    optimizeCss: true,
  },
};

export default withNextIntl(nextConfig);
