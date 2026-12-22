import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  images: isStaticExport
    ? { unoptimized: true }
    : {
        formats: ["image/avif", "image/webp"],
        qualities: [75, 85],
      },
  compress: true,
  poweredByHeader: false,
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/images/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, stale-while-revalidate=86400",
                },
              ],
            },
            {
              source: "/:path*",
              headers: [
                {
                  key: "X-Content-Type-Options",
                  value: "nosniff",
                },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "X-Frame-Options",
                  value: "SAMEORIGIN",
                },
              ],
            },
          ];
        },
      }),
  experimental: {
    cpus: 1,
    staticGenerationMaxConcurrency: 1,
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
};

export default nextConfig;
