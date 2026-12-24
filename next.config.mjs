import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true }, // static logo files are served as-is; no dependency on a server-side image optimizer
  webpack: (config) => { config.resolve.alias["@"] = path.join(root, "src"); return config; },
};
export default nextConfig;
