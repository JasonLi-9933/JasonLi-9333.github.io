import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (user site served from the domain root).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
