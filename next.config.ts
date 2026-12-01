import type { NextConfig } from "next";

const buildId =
  process.env.VERCEL_GIT_COMMIT_SHA ||
  process.env.VERCEL_DEPLOYMENT_ID ||
  Date.now().toString();

const noCacheHeaders = [
  {
    key: "Cache-Control",
    value: "no-cache, no-store, must-revalidate, max-age=0",
  },
  {
    key: "Pragma",
    value: "no-cache",
  },
  {
    key: "Expires",
    value: "0",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_BUILD_ID: buildId,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/",
        headers: noCacheHeaders,
      },
      {
        source: "/:path((?!_next/static|_next/image|pictures|videos|fonts|docs|api/weather).*)",
        headers: noCacheHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/ugyeletek",
        destination: "/ugyelet",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
