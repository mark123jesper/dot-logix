import type { NextConfig } from "next";

const devOrigin = process.env.NEXT_DEV_ORIGIN;
// The site is fully static. `NEXT_STATIC_EXPORT=1` produces the plain `out/`
// folder used for hosting; normal dev and `npm run build` stay unchanged.
const isExport = process.env.NEXT_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: devOrigin ? [devOrigin] : undefined,
  ...(isExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
