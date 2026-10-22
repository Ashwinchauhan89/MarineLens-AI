import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // TypeScript validation is tested independently via `npx tsc --noEmit`
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
