import path from "node:path";
import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`, ready for GitHub Pages.
 * On Pages the site lives under /<repo-name>/, so the deploy sets NEXT_PUBLIC_BASE_PATH=/<repo-name>.
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: { unoptimized: true },
  devIndicators: false,
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
