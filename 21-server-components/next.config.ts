import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true, // caching is opt-in, with 'use cache'
  partialPrefetching: true,
};

export default nextConfig;
