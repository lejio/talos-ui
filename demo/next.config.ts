import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@talos-ui/ui"],
  output: "standalone",
};

export default nextConfig;
