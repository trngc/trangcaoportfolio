import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { localPatterns: [{ pathname: "/media/**", search: "" }] },
  // The SharePoint project left the wall for One Ask Away.
  redirects: async () => [{ source: "/sp", destination: "/#work", permanent: false }]
};

export default nextConfig;
