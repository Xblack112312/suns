import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com"
      }
    ]
  },
  env: {
      NEXTAUTH_URL: isProd
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000",
  }
};

export default nextConfig;
