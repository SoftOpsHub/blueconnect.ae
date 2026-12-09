import type { NextConfig } from "next";

// Static export for GitHub Pages. `trailingSlash` makes every route a folder
// with an index.html, so https://blueconnect.ae/terms/ (the URL registered in
// App Store Connect) resolves exactly, with or without the slash.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // prod | stag | dev — picks the host and app in src/lib/environments.json.
  env: { SITE_ENV: process.env.SITE_ENV || "prod" },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
