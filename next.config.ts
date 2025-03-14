import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit( {
  cacheOnNavigation: true,
  swSrc: "app/_shared/config/sw.ts",
  swDest: "public/sw.js",
  reloadOnOnline: true
} );

const nextConfig: NextConfig = withSerwist( {
    /* config options here */
})

export default nextConfig;
