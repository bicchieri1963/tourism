"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Anchor, History, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const timelineIcons = [History, Anchor, Sparkles];

export function About() {
  const t = useTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];
  const timeline = t.raw("timeline") as {
    year: string;
    title: string;
    text: string;
  }[];

  return (
    <section id="about" className="relative section-glow py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("intro")}
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-base leading-relaxed text-slate-400 first:text-lg first:text-slate-300"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="relative space-y-0">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-teal-glow/60 via-teal-glow/20 to-transparent" />
            {timeline.map((item, i) => {
              const Icon = timelineIcons[i] ?? Anchor;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative flex gap-6 pb-10 last:pb-0"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-teal-glow/40 bg-ocean-900 shadow-[0_0_20px_rgba(45,212,191,0.25)]">
                    <Icon className="h-5 w-5 text-teal-bright" />
                  </div>
                  <GlassCard className="flex-1" hover={false}>
                    <span className="text-xs font-semibold uppercase tracking-widest text-teal-glow">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.text}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
