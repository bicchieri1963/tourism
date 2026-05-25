"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { UtensilsCrossed, AlertTriangle, WheatOff } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { defaultMenu } from "@/lib/menu";

export function MenuSection() {
  const t = useTranslations("menu");

  return (
    <section id="menu" className="relative section-glow py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mx-auto grid max-w-3xl gap-4">
          {defaultMenu.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="flex items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-warm/15">
                  <UtensilsCrossed className="h-5 w-5 text-amber-warm" />
                </div>
                <div className="flex-1 border-l border-white/10 pl-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-glow">
                    {t(item.courseKey)}
                  </p>
                  <p className="mt-1 font-display text-lg text-white">
                    {t(item.descriptionKey)}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <div className="glass flex flex-1 items-start gap-3 rounded-xl p-4">
            <WheatOff className="mt-0.5 h-5 w-5 shrink-0 text-teal-bright" />
            <p className="text-sm text-slate-400">{t("glutenFree")}</p>
          </div>
          <div className="glass flex flex-1 items-start gap-3 rounded-xl p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-warm" />
            <p className="text-sm text-slate-400">{t("intolerance")}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
