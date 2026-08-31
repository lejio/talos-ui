import type { NextConfig } from "next";

const isGitHubPages = Boolean(process.env.GITHUB_PAGES);

const nextConfig: NextConfig = {
  transpilePackages: ["@talos-ui/ui"],
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath: "/talos-ui",
        assetPrefix: "/talos-ui",
        images: { unoptimized: true },
      }
    : {
        output: "standalone" as const,
      }),
};

export default nextConfig;
