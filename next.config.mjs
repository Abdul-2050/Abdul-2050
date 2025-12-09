/** @type {import('next').NextConfig} */
const mediaDomains = (process.env.NEXT_PUBLIC_WP_MEDIA_DOMAIN || 'example.com')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

const nextConfig = {
  compiler: {
    styledComponents: true
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'source.unsplash.com' },
      ...mediaDomains.map((hostname) => ({ protocol: 'https', hostname }))
    ]
  },
  experimental: {
    optimizePackageImports: ['react-icons']
  }
};

export default nextConfig;
