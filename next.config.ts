import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    
    // Exclude Hardhat and Node.js specific modules from client bundle
    config.externals.push({
      "hardhat": "hardhat",
      "fs": "fs",
      "net": "net",
      "tls": "tls",
      "child_process": "child_process"
    });
    
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      child_process: false,
    };
    
    return config;
  },
};

export default nextConfig;
