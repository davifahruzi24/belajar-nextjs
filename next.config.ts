import type { NextConfig } from "next";
import { hostname } from "node:os";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,

    // remotePatterns: [
    //   {
    //     protocol: "https",
    //     hostname: "logowik.com",
    //     pathname: "/**",
    //   },
    // ],
  },
};

export default nextConfig;
