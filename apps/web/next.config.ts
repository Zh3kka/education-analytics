import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  transpilePackages: ["@education/domain", "@education/ingestion"]
};

export default nextConfig;
