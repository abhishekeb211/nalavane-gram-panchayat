import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages read JSON that staff can change without a rebuild. Cache Components
  // would prerender a shell and could keep new notices off the public site.
};

export default nextConfig;
