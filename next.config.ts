import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      // Treat .glsl / .vert / .frag files as raw text strings
      "*.glsl":      { loaders: ["raw-loader"], as: "*.js" },
      "*.vert.glsl": { loaders: ["raw-loader"], as: "*.js" },
      "*.frag.glsl": { loaders: ["raw-loader"], as: "*.js" },
      "*.vert":      { loaders: ["raw-loader"], as: "*.js" },
      "*.frag":      { loaders: ["raw-loader"], as: "*.js" },
    },
  },
};

export default nextConfig;
