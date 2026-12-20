import type { NextConfig } from "next";

/* ========================================
   NEXT.JS CONFIGURATION
======================================== */
const nextConfig: NextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,

    output: "export",
    basePath: "/developer-portfolio",
    trailingSlash: true,

    images: {
        unoptimized: true,
    },
};

export default nextConfig;