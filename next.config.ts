import type { NextConfig } from "next";

// Send the bare domain and the vercel.app alias to the canonical www host.
// Only these exact hosts match, so preview deployments keep working.
const canonicalHostRedirects = ["crzookie.com", "crzookie.vercel.app"].map((host) => ({
  source: "/:path*",
  has: [{ type: "host" as const, value: host }],
  destination: "https://www.crzookie.com/:path*",
  permanent: true,
}));

const nextConfig: NextConfig = {
  async redirects() {
    return canonicalHostRedirects;
  },
};

export default nextConfig;
