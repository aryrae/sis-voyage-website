import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The map had its own page until December 2026. It now opens the Ouagadougou page.
  redirects: async () => [
    { source: "/map-of-ouagadougou", destination: "/things-to-do-in-ouagadougou", permanent: true },
    { source: "/fr/carte-de-ouagadougou", destination: "/fr/que-faire-a-ouagadougou", permanent: true },
  ],
};

export default nextConfig;
