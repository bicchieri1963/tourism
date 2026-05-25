"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

export function Pricing() {
  const t = useTranslations("pricing");

  const plans = [
    { key: "adult" as const, highlight: true },
    { key: "child" as const, highlight: false },
    { key: "infant" as const, highlight: false },
  ];

  return (
    <section id="pricing" className="relative section-glow py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map(({ key, highlight }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard
                strong={highlight}
                className={cn(
                  "relative h-full text-center",
                  highlight &&
                    "ring-2 ring-teal-glow/50 shadow-[0_0_40px_rgba(45,212,191,0.2)]",
                )}
              >
                {highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-glow px-4 py-1 text-xs font-bold uppercase tracking-wider text-ocean-950">
                    {t("highlight")}
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-white">
                  {t(`${key}.title`)}
                </h3>
                <p
                  className={cn(
                    "mt-4 font-display font-bold",
                    highlight ? "text-5xl gradient-text" : "text-4xl text-white",
                  )}
                >
                  {t(`${key}.price`)}
                </p>
                <p className="mt-4 text-sm text-slate-400">
                  {t(`${key}.description`)}
                </p>
                {highlight && (
                  <div className="mt-6 flex justify-center">
                    <Check className="h-5 w-5 text-teal-glow" />
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
