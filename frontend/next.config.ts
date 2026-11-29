import type { NextConfig } from "next";

/** Signed-in app, admin and one-off auth steps: never in search results. */
const PRIVATE_ROUTES = [
  "/chat",
  "/contacts",
  "/archive",
  "/blocked",
  "/groups",
  "/message-requests",
  "/profile",
  "/search",
  "/settings",
  "/support",
  "/user",
  "/admin",
  "/verify",
  "/verify-link",
  "/forgot-password",
  "/reset-password",
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return PRIVATE_ROUTES.flatMap((route) => [
      { source: route, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: `${route}/:path*`, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ]);
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
