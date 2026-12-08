import type { NextConfig } from "next";

// Sem o domínio, canonical, sitemap e Open Graph sairiam apontando para localhost.
// Falha alto no build em vez de publicar errado (no Coolify: Build Variable).
// Sem protocolo ("claraflores.com.br") o site assume https:// (ver normalizarUrl em content/site.ts).
if (process.env.npm_lifecycle_event === "build") {
  const valor = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!valor) {
    throw new Error("Defina NEXT_PUBLIC_SITE_URL (ex.: https://seudominio.com.br) antes do build.");
  }
  const comProtocolo = /^https?:\/\//i.test(valor) ? valor : `https://${valor}`;
  if (!URL.canParse(comProtocolo) || !new URL(comProtocolo).hostname.includes(".")) {
    throw new Error(`NEXT_PUBLIC_SITE_URL inválida: "${valor}". Use algo como https://seudominio.com.br`);
  }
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
