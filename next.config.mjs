/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,

  images: {
    // Optimization ON: next/image serves resized AVIF/WebP instead of the original files
    // (several of which are multi-MB / 4000px+). Needs a Node server (`next start`) or Vercel.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "magnus.cost2costsupplement.com",
      },
    ],
    // Up to 3840 so full-width images stay sharp on large / retina desktop screens.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    minimumCacheTTL: 31536000,
  },

  // The /shop page was removed; send old links to /product.
  async redirects() {
    return [
      { source: "/shop", destination: "/product/", permanent: true },
      { source: "/shop/:path*", destination: "/product/", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
{
  key: "Content-Security-Policy",
  value: [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://magnus.cost2costsupplement.com https://www.google-analytics.com https://www.googletagmanager.com https://stats.g.doubleclick.net",
    "font-src 'self' data: https://fonts.gstatic.com",
    "connect-src 'self' http://localhost:5000 https://www.promolecules.com https://www.promolecules.co.in https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://cloudflareinsights.com",
    "frame-src https://www.googletagmanager.com",
    "frame-ancestors 'self'",
  ].join("; "),
},
        ],
      },
    ];
  },
};

export default nextConfig;