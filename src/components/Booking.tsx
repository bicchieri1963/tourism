"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import {
  PRICE_ADULT,
  PRICE_CHILD,
} from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/i18n/routing";

function Counter({
  label,
  value,
  onChange,
  min = 0,
  max = 20,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
      <span className="text-sm text-slate-300">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="rounded-full p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Decrease"
        >
          <Minus size={18} />
        </button>
        <span className="w-8 text-center font-mono text-lg font-semibold text-white">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="rounded-full p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Increase"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

export function Booking() {
  const t = useTranslations("booking");
  const locale = useLocale() as Locale;

  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const total = useMemo(
    () => adults * PRICE_ADULT + children * PRICE_CHILD,
    [adults, children],
  );

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);

  const handleWhatsApp = () => {
    if (!date || !name.trim() || !phone.trim()) return;
    const url = buildWhatsAppUrl({
      date,
      adults,
      children,
      infants,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      total,
      locale,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const canSubmit = date && name.trim() && phone.trim() && adults >= 1;

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal-glow/50 focus:outline-none focus:ring-2 focus:ring-teal-glow/20";

  return (
    <section
      id="book"
      className="relative border-y border-white/5 bg-ocean-900/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-5">
          <GlassCard className="lg:col-span-3" strong>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">
                  {t("date")}
                </span>
                <input
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                  placeholder={t("selectDate")}
                />
              </label>

              <Counter label={t("adults")} value={adults} onChange={setAdults} min={1} />
              <Counter label={t("children")} value={children} onChange={setChildren} />
              <Counter label={t("infants")} value={infants} onChange={setInfants} />

              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">{t("name")}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">{t("phone")}</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">{t("notes")}</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </GlassCard>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <GlassCard strong className="sticky top-28 h-fit">
              <p className="text-sm uppercase tracking-widest text-slate-500">
                {t("total")}
              </p>
              <p className="mt-2 font-display text-5xl font-bold gradient-text">
                €{total}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-400">
                <li>
                  {adults} × €{PRICE_ADULT} {t("perPerson")}
                </li>
                {children > 0 && (
                  <li>
                    {children} × €{PRICE_CHILD} {t("perPerson")}
                  </li>
                )}
                {infants > 0 && (
                  <li>
                    {infants} 0–4 — {t("free")}
                  </li>
                )}
              </ul>
              <div className="mt-8">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={handleWhatsApp}
                >
                  <MessageCircle size={18} />
                  {t("cta")}
                </Button>
                {!canSubmit && (
                  <p className="mt-3 text-center text-xs text-slate-500">
                    {t("selectDate")} · {t("name")} · {t("phone")}
                  </p>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
