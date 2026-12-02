import type { NextConfig } from "next";

// Static export so the site can be hosted anywhere (GitHub Pages, Vercel, Netlify).
// For GitHub Pages under a sub-path (e.g. /Portfolio) set NEXT_PUBLIC_BASE_PATH=/Portfolio at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
