import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: no server runtime, deploys to Cloudflare Pages as plain files.
  output: "export",
  images: { unoptimized: true }, // ponytail: page ships zero images; this just disables the optimizer route
};

export default nextConfig;
