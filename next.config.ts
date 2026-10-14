import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// TODO: Don't forget to add images for ja, ko, nb, ps, sv, th
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // A static export has no image optimizer; Workers serves the files as-is.
    unoptimized: true,
  },
  // Security headers used to live in `headers()`, which a static export cannot
  // emit. They live in public/_headers, which Workers static assets applies.
  experimental: {
    optimizeCss: true,
  },
};

export default withNextIntl(nextConfig);
