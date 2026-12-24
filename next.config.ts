import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/food", destination: "/activities#food", permanent: true },
      { source: "/experience", destination: "/activities#experience", permanent: true },
    ];
  },
};

export default nextConfig;
