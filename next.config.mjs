/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: '1mb'
    }
  },
  images: {
    // No external domains required; using local assets. Unoptimized to avoid image loader warnings in dev.
    unoptimized: true
  }
};

export default nextConfig; 