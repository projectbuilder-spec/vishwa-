"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

const PILLARS = [
  {
    number: "01",
    icon: Sparkles,
    title: "Spotless Standards",
    text: "Clean, well-maintained bedrooms and fresh bathrooms praised consistently by guests.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Central Milagatta",
    text: "Conveniently situated on Main Road directly behind Shivamogga K.S.R.T.C Bus Stand.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Warm Hospitality",
    text: "Polite, approachable staff dedicated to calm, welcoming stays for families and travellers.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Trusted 4.8★ Stay",
    text: "Recognised across 69 Google reviews for comfort, cleanliness, and fresh hospitality.",
  },
];

export function SignaturePillars({ settings }: { settings: SiteSettings }) {
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative bg-[#0F241D] py-16 text-ivory lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        {/* Live Shivamogga Clock Bar */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-ivory/15 pb-7 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-champagne shadow-[0_0_12px_#e1c78e]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-light">
              The Hallmark of {settings.businessName}
            </p>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-champagne/30 bg-charcoal-soft/90 px-5 py-2 text-[10px] uppercase tracking-[0.22em] text-ivory/85">
            <Clock className="h-3.5 w-3.5 text-champagne-light" />
            <span>Shivamogga Local Time</span>
            <span className="h-3 w-[1px] bg-ivory/20" />
            <span className="font-semibold text-champagne-light">
              {istTime || "IST"}
            </span>
          </div>
        </div>

        {/* 4 Emerald & Brass Pillar Tiles */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal-soft/65 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-champagne/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/35 bg-obsidian text-champagne-light transition-colors group-hover:bg-champagne group-hover:text-obsidian">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-serif text-xl italic text-champagne/55">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-light text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs font-light leading-[1.75] text-ivory/70">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FloatingConciergeDock({
  settings,
}: {
  settings: SiteSettings;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border border-champagne/40 bg-obsidian/92 p-2 shadow-luxury-dark backdrop-blur-xl md:flex"
        >
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-champagne px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-champagne-light"
          >
            <Phone className="h-3.5 w-3.5" />
            Call Desk
          </a>
          <a
            href={buildWhatsAppUrl({ whatsapp: settings.whatsapp })}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Concierge"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-champagne-light transition-colors hover:border-champagne hover:bg-charcoal-soft"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne-light"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
