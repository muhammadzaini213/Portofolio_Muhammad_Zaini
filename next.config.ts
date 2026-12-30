import type { NextConfig } from "next";
import { version } from "./package.json";

const nextConfig: NextConfig = {
  // Versi yang tampil di panel admin; package.json diisi scripts/version.py
  env: { APP_VERSION: version },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "user-attachments.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
