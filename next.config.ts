import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/digital-parent", destination: "/digital-learning-parent", permanent: true },
      { source: "/digital-parent/:path*", destination: "/digital-learning-parent/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
