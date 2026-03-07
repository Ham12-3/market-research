import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only bundle icons that are imported (smaller client bundle)
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  // Faster production builds
  reactStrictMode: true,
};

export default nextConfig;
