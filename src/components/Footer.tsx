"use client";

import { useTranslations } from "next-intl";
import { BRAND_NAME, LOGO_TEXT } from "@/lib/constants";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ocean-950 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.2em] text-white">
            {LOGO_TEXT}
          </p>
          <p className="mt-1 text-xs text-slate-500">{BRAND_NAME}</p>
          <p className="mt-2 text-xs text-slate-600">{t("tagline")}</p>
        </div>
        <p className="text-xs text-slate-500">
          © {year} {BRAND_NAME}. {t("rights")}.
        </p>
      </div>
    </footer>
  );
}
