import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable standalone output for Docker optimization
  output: 'standalone',
  allowedDevOrigins: ['skyfobs-office', '127.0.0.1'],
};

export default nextConfig;
