import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  // Pictures and music stay on the guest's phone for a day; after that they show at once and refresh in the background.
  headers: async () =>
    ["/stage/:path*", "/assets/:path*", "/audio/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
    })),
};
export default config;
