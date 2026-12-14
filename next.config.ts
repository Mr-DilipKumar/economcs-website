import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow isolated verification builds when an existing Next cache is locked.
  distDir: process.env.ARTHAPREP_BUILD_DIR || ".next",
  reactStrictMode: true,
  devIndicators: false,
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
