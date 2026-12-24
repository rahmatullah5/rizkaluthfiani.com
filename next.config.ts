import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // One canonical host, so search engines don't see two copies of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rizkaluthfiani.com" }],
        destination: "https://rizkaluthfiani.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
