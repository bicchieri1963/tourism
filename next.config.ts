import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";
import { fileURLToPath } from "url";

const appRoot = path.dirname(fileURLToPath(import.meta.url));

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Evita che Next usi la root del monorepo Chainradar (causa compile infinita)
  turbopack: {
    root: appRoot,
  },
  outputFileTracingRoot: appRoot,
};

export default withNextIntl(nextConfig);
