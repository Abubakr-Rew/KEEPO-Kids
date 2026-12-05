import type { NextConfig } from "next";

// Для GitHub Pages укажите NEXT_PUBLIC_BASE_PATH="/имя-репозитория" при сборке.
// Для Vercel переменная не нужна.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
