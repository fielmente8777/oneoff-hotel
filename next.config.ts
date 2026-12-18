import type { NextConfig } from "next";

// Long-lived cache for files served from /public (images, videos, fonts).
// These files are not content-hashed, so we cache for 30 days and let
// browsers/CDNs revalidate in the background instead of using "immutable".
const PUBLIC_ASSET_CACHE =
  "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    // All remote media is served through the media.eazotel.com CDN
    // (CloudFront in front of S3) instead of hitting the S3 bucket directly.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.eazotel.com",
        pathname: "/one-off-hotels/**",
      },
    ],

    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Cache optimized images for 31 days.
    minimumCacheTTL: 2678400,

    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source:
          "/:path*.(jpg|jpeg|png|webp|avif|gif|svg|ico|mp4|webm|woff|woff2|ttf|otf)",
        headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }],
      },
    ];
  },

  experimental: {
    optimizePackageImports: ["react-icons", "swiper", "react-datepicker"],
    scrollRestoration: true,
  },
};

export default nextConfig;
