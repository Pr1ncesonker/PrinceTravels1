import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages read the auth cookie, so they render per request.
  cacheComponents: false,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
