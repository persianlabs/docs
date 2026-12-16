import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next's built-in typecheck crashes writing tsbuildinfo with TypeScript 7
  // (tsgo). Type checking is run separately via `pnpm typecheck`.
  typescript: { ignoreBuildErrors: true },
};
export default nextConfig;
