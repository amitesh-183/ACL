import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["images.unsplash.com"],
  },
  allowedDevOrigins: ["192.168.1.10"],
};

export default nextConfig;
