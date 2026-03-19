import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['@clerk/nextjs'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
      },
    ],
  },
}

export default nextConfig