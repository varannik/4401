/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [{ hostname: 'cdn.sanity.io' }, { hostname: 'source.unsplash.com' }],
    dangerouslyAllowSVG: true,
  },
  reactStrictMode: true,
  transpilePackages: ['@repo/ui'],
  experimental: { taint: true },
  typescript: {
    ignoreBuildErrors: true,
  },
};
