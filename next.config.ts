import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    formats: ["image/webp"],
    qualities: [75, 90, 95],
    minimumCacheTTL: 31_536_000,
  },
};

export default nextConfig;
