import type { NextConfig } from "next";

const s3PublicUrl = process.env.S3_PUBLIC_URL;
const s3ImagePattern = s3PublicUrl
  ? new URL(`${s3PublicUrl.replace(/\/+$/, "")}/**`)
  : undefined;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.flashscore.com",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      ...(s3ImagePattern ? [s3ImagePattern] : []),
    ],
  },
};

export default nextConfig;
