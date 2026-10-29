
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.aaryaloans.com',
          },
        ],
        destination: 'https://aaryaloans.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
