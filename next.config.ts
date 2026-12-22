import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [560, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [60, 75],
  },
  // The game shares its results with a link per level.
  redirects: async () => [{ source: "/anti-a11y/:level(\\d)", destination: "/anti-a11y", permanent: false }],
  // Apple's file has no extension, so its type has to be set here.
  headers: async () => [
    { source: "/.well-known/apple-app-site-association", headers: [{ key: "Content-Type", value: "application/json" }] },
  ],
  experimental: {
    inlineCss: true,
    viewTransition: true,
  },
}

export default nextConfig
