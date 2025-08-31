// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Notion attachments (baru)
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com", pathname: "/**" },
      // Notion (lama & variasi)
      { protocol: "https", hostname: "secure.notion-static.com", pathname: "/**" },
      { protocol: "https", hostname: "s3.us-west-2.amazonaws.com", pathname: "/secure.notion-static.com/**" },
      { protocol: "https", hostname: "www.notion.so", pathname: "/images/**" },
      { protocol: "https", hostname: "notion.so", pathname: "/images/**" },
      // Sering dipakai untuk cover
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
