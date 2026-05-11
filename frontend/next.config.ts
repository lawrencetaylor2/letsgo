import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    // Use /local-path during development, and an empty string (root) in production
    //  basePath: process.env.NODE_ENV === 'development' ? '/home' : '',
    allowedDevOrigins: ["127.0.0.1", "localhost:8081"],
    rewrites: async () => [
        {
            source: "/auth/:path*",
            destination: "http://localhost:8081/:path*",
        },
        {
            source: "/api/:path*",
            destination: "http://localhost:8081/api/:path*",
        },
    ],
    experimental: {
        serverActions: {
            // Add your Gateway's full URL (e.g., http://localhost:8081)
            allowedOrigins: ["localhost:8081", "127.0.0.1:8081"],
        },
    },
};

export default nextConfig;
