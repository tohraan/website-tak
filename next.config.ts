import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One address per page. Both hosts served every URL with a 200, so search
  // engines saw the whole site twice.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.theaviatorskeep.com" }],
        destination: "https://theaviatorskeep.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
