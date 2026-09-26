import type { NextConfig } from "next";

// Static export for GitHub Pages. `trailingSlash` makes every route a folder
// with an index.html, so https://blueconnect.ae/terms/ (the URL registered in
// App Store Connect) resolves exactly, with or without the slash.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
