import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "10.127.88.211",
    "192.168.18.10",
  ],
};

export default nextConfig;
