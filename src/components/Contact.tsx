"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PHONE_DISPLAY } from "@/lib/constants";
import { contactWhatsAppUrl } from "@/lib/whatsapp";

export function Contact() {
  const t = useTranslations("contact");
  const rules = t.raw("rules") as string[];

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-ocean-900/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard strong className="text-center lg:text-left">
              <Button
                href={contactWhatsAppUrl()}
                variant="primary"
                external
                className="w-full sm:w-auto"
              >
                <MessageCircle size={20} />
                {t("whatsapp")}
              </Button>
              <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
                <Phone className="h-5 w-5 text-teal-bright" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    {t("phone")}
                  </p>
                  <a
                    href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
                    className="text-lg font-medium text-white hover:text-teal-bright"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <div className="space-y-6">
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <CalendarCheck className="h-5 w-5 text-teal-glow" />
                <h3 className="font-display text-lg font-semibold text-white">
                  {t("rulesTitle")}
                </h3>
              </div>
              <ul className="space-y-3">
                {rules.map((rule) => (
                  <li
                    key={rule}
                    className="flex gap-3 text-sm leading-relaxed text-slate-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-glow" />
                    {rule}
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard>
              <h3 className="font-display text-lg font-semibold text-white">
                {t("cancellationTitle")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {t("cancellation")}
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
