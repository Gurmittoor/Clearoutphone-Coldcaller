import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://app.gohighlevel.com https://*.gohighlevel.com;",
          },
          {
            key: "X-Frame-Options",
            value: "ALLOW-FROM https://app.gohighlevel.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
