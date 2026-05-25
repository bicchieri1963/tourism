"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Clock, Ship, Moon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const stepIcons = [Clock, Ship, Moon];

export function Experience() {
  const t = useTranslations("experience");
  const steps = t.raw("steps") as {
    time: string;
    title: string;
    description: string;
    location: string;
  }[];

  return (
    <section
      id="experience"
      className="relative border-y border-white/5 bg-ocean-900/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = stepIcons[i] ?? Clock;
            return (
              <motion.div
                key={step.time}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <GlassCard className="relative h-full overflow-hidden">
                  <div className="absolute -right-4 -top-4 text-8xl font-bold text-white/[0.03]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mb-4 inline-flex rounded-xl bg-teal-glow/15 p-3">
                    <Icon className="h-6 w-6 text-teal-bright" />
                  </div>
                  <p className="font-mono text-sm font-medium text-teal-glow">
                    {step.time}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-wider text-slate-500">
                    📍 {step.location}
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
