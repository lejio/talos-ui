import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@talos-ui/ui"],
  ...(process.env.NODE_ENV === "production"
    ? { output: "standalone" as const }
    : {}),
};

export default nextConfig;
