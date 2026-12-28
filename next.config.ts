import type { NextConfig } from "next";

// Static export: the site is plain files, so any web server or static host can serve it.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
