/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: [
    "@prisma/client",
    "bcryptjs",
    "@prisma/adapter-better-sqlite3"
  ],
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb"
    }
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

// Config reload trigger: 2026-07-08T14:27:00Z
export default nextConfig;

