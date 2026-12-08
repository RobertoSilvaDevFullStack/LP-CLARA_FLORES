import type { NextConfig } from "next";

// Sem o domínio, canonical, sitemap e Open Graph sairiam apontando para localhost.
// Falha alto no build em vez de publicar errado (no Coolify: Build Variable).
if (process.env.npm_lifecycle_event === "build" && !process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error("Defina NEXT_PUBLIC_SITE_URL (ex.: https://seudominio.com.br) antes do build.");
}

const nextConfig: NextConfig = {
  // Coolify (Docker): servidor Node mínimo em .next/standalone
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
