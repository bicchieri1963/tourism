"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOGO_TEXT } from "@/lib/constants";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const localeLabels: Record<Locale, string> = {
  it: "IT",
  en: "EN",
  es: "ES",
};

const navKeys = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "menu", href: "#menu" },
  { key: "book", href: "#book" },
  { key: "contact", href: "#contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = (next: Locale) => {
    router.replace(pathname, { locale: next });
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-ocean-950/90 shadow-lg backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a
          href="#home"
          className="font-display text-sm font-bold tracking-[0.25em] text-white sm:text-base"
        >
          {LOGO_TEXT}
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navKeys.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                className="text-sm text-slate-300 transition-colors hover:text-teal-bright"
              >
                {t(key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 rounded-full glass p-1 lg:flex">
          {routing.locales.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => switchLocale(loc)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
                locale === loc
                  ? "bg-teal-glow text-ocean-950"
                  : "text-slate-400 hover:text-white",
              )}
            >
              {localeLabels[loc]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 bg-ocean-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navKeys.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-slate-200 hover:bg-white/5"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex justify-center gap-2 border-t border-white/10 px-5 py-4">
              {routing.locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => switchLocale(loc)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold",
                    locale === loc
                      ? "bg-teal-glow text-ocean-950"
                      : "glass text-slate-300",
                  )}
                >
                  {localeLabels[loc]}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
