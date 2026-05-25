"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CloudRain, RefreshCw, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const legalIcons = [CloudRain, RefreshCw, ShieldCheck];
const legalKeys = ["weather", "refund", "safety"] as const;

export function Legal() {
  const t = useTranslations("legal");

  return (
    <section id="legal" className="relative section-glow py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading label={t("label")} title={t("title")} />

        <div className="grid gap-6 md:grid-cols-3">
          {legalKeys.map((key, i) => {
            const Icon = legalIcons[i];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="h-full">
                  <Icon className="mb-4 h-8 w-8 text-teal-bright" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {t(`${key}.title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {t(`${key}.text`)}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
