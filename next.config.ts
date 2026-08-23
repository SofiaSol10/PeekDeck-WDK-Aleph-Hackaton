import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      "sodium-native": "sodium-javascript",
    },
  },
};

export default nextConfig;