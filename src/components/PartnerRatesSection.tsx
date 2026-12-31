"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, RefreshCw, Sparkles } from "lucide-react";

interface PartnerRate {
  id: string;
  provider: string;
  badge: string;
  color: string;
  price: number;
  note: string;
  url: string;
  rooms: { name: string; price: number; perks: string }[];
}

export default function PartnerRatesSection() {
  const [rates, setRates] = useState<PartnerRate[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/rates", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setRates(data.rates || []);
        setUpdatedAt(
          new Date(data.updatedAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  if (rates.length === 0) return null;

  const lowestPrice = Math.min(...rates.map((r) => r.price));

  return (
    <section id="rates" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-[1160px] px-5 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-beige pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
                Published Tariffs
              </p>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light text-obsidian sm:text-5xl">
              Compare Partner{" "}
              <span className="italic text-champagne-dark">Rates</span>
            </h2>
            <p className="mt-2 max-w-xl text-xs font-light leading-relaxed text-warm-gray">
              Reference snapshot across leading travel platforms • Updated{" "}
              {updatedAt || "just now"}. Tap any partner to inspect room options
              externally.
            </p>
          </div>

          <button
            onClick={fetchRates}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-obsidian transition-all hover:border-champagne hover:text-champagne-dark"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            Refresh Snapshot
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-beige bg-white shadow-luxury">
          {rates.map((item, idx) => {
            const isOpen = expanded === item.id;
            const isLowest = item.price === lowestPrice;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`${
                  idx !== rates.length - 1 ? "border-b border-beige/70" : ""
                } ${isLowest ? "bg-champagne/[0.06]" : "bg-white"}`}
              >
                <div className="flex flex-col justify-between gap-4 px-5 py-5 transition-colors hover:bg-ivory/75 sm:flex-row sm:items-center sm:px-8">
                  <div className="flex min-w-0 items-start gap-4 sm:items-center">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.badge}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-serif text-2xl font-medium text-obsidian transition-colors hover:text-champagne-dark"
                        >
                          {item.provider}
                        </a>
                        {isLowest && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-obsidian px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-champagne-light">
                            <Sparkles className="h-2.5 w-2.5" />
                            Lowest Listed
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-light text-warm-gray">
                        {item.note}
                      </p>
                      <button
                        onClick={() => setExpanded(isOpen ? null : item.id)}
                        className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:text-champagne-dark"
                      >
                        {isOpen ? "Hide room tiers" : "See room tiers"}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="text-[9px] uppercase tracking-[0.22em] text-warm-gray">
                        Listed Rate
                      </p>
                      <p className="font-serif text-3xl font-medium text-obsidian">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all ${
                        isLowest
                          ? "bg-obsidian text-champagne-light hover:bg-champagne hover:text-obsidian"
                          : "border border-beige text-obsidian hover:border-champagne hover:bg-champagne/10"
                      }`}
                    >
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-beige/50 bg-cream/40"
                    >
                      <div className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-2 sm:px-8">
                        {item.rooms.map((rm) => (
                          <div
                            key={rm.name}
                            className="flex items-center justify-between rounded-2xl border border-beige/80 bg-white px-5 py-3.5"
                          >
                            <div>
                              <p className="font-serif text-lg text-obsidian">
                                {rm.name}
                              </p>
                              <p className="text-[11px] font-light text-warm-gray">
                                {rm.perks}
                              </p>
                            </div>
                            <p className="font-serif text-xl font-medium text-champagne-dark">
                              ₹{rm.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
