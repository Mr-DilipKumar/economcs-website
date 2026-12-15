import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "1";
const nextConfig: NextConfig = {
  ...(githubPages ? {
    output: "export" as const,
    basePath: "/economcs-website",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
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
