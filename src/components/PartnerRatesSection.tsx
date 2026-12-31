"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink, RefreshCw } from "lucide-react";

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
        setUpdatedAt(new Date(data.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  if (rates.length === 0) return null;

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
              Partner Comparison
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal md:text-4xl">
              Compare Booking Rates
            </h2>
            <p className="mt-1 text-xs text-warm-gray">
              Snapshot of listed booking partner rates • Last refreshed {updatedAt || "just now"}.
              Final rates are confirmed directly by the property.
            </p>
          </div>
          <button
            onClick={fetchRates}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-white px-4 py-2 text-xs font-medium text-charcoal transition-all hover:border-champagne"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh Rates
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-beige bg-white shadow-sm">
          {rates.map((item, idx) => {
            const isOpen = expanded === item.id;
            return (
              <div
                key={item.id}
                className={`${idx !== rates.length - 1 ? "border-b border-beige/70" : ""}`}
              >
                <div className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-ivory/60 sm:px-6">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.badge}
                    </span>
                    <div className="min-w-0">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                      >
                        {item.provider}
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                      <p className="truncate text-xs text-warm-gray">{item.note}</p>
                      <button
                        onClick={() => setExpanded(isOpen ? null : item.id)}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-charcoal hover:text-champagne-dark"
                      >
                        See rooms
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-right"
                  >
                    <p className="font-serif text-2xl font-semibold text-charcoal">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-champagne-dark">
                      View Deal
                    </p>
                  </a>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden bg-cream/45"
                    >
                      <div className="space-y-2 px-6 py-4">
                        {item.rooms.map((rm) => (
                          <div
                            key={rm.name}
                            className="flex items-center justify-between rounded-xl border border-beige/70 bg-white px-4 py-2.5 text-xs"
                          >
                            <div>
                              <p className="font-medium text-charcoal">{rm.name}</p>
                              <p className="text-warm-gray">{rm.perks}</p>
                            </div>
                            <p className="font-semibold text-charcoal">
                              ₹{rm.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
