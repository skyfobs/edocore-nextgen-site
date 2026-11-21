import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable standalone output for Docker optimization
  output: 'standalone',
  allowedDevOrigins: ['skyfobs-office', '127.0.0.1'],
  images: {
    // Cache optimized variants for a day to cut sharp CPU/memory churn
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;
