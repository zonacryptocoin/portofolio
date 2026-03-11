/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    prefetchInlining: {
      maxSize: Infinity,
      maxBundleSize: Infinity,
    },
  },
}

module.exports = nextConfig
