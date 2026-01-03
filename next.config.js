/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    // Fix the lockfile warning
    resolveAlias: {
      // Empty config to avoid warnings
    }
  }
}

module.exports = nextConfig
