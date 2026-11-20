import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pure static site (no server features) — deployed as Cloudflare Workers static assets from ./out
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
