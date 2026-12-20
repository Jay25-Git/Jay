import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site is plain HTML/JS, so it runs on Vercel, GitHub Pages or anywhere.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
