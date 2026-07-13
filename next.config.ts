import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack rooted at this project (the folder with package.json),
  // so Vercel monorepo / parent-folder detection cannot resolve the wrong root.
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
