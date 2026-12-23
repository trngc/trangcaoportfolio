import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { localPatterns: [{ pathname: "/media/**", search: "" }] }
};

export default nextConfig;
