import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    // Move the dev-mode "N" indicator off the bottom-left so it doesn't
    // overlap the admin sidebar's Sign Out button.
    position: "bottom-right",
  },
};

export default nextConfig;
