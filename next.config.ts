import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/ghPagesImageLoader.ts",
      }
    : {
        formats: ["image/webp"],
        minimumCacheTTL: 31536000,
      },
};

export default nextConfig;
