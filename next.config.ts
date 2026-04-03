import type { NextConfig } from "next";
import { paths } from "./path";

const nextConfig: NextConfig = {
  // typescript: {
  //   // Set to false to allow build to continue even with TypeScript errors
  //   // This allows you to see all errors at once
  //   ignoreBuildErrors: false,
  // },
  // eslint: {
  //   // Set to false to allow build to continue even with ESLint errors
  //   ignoreDuringBuilds: false,
  // },
  async redirects() {
    return [
      {
        source: "/",
        destination: paths.auth.base,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
