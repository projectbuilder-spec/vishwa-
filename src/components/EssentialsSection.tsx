"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ESSENTIAL_AMENITIES } from "@/lib/data";

export default function EssentialsSection() {
  return (
    <section className="overflow-hidden bg-cream py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-5 lg:grid-cols-12 lg:px-10">
        {/* Curtain-Wipe Branded Dental Kit Feature Image */}
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
          className="lg:col-span-6"
        >
          <div className="overflow-hidden rounded-3xl border border-beige bg-white p-3.5 shadow-luxury">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/amenities-kit.jpg"
                alt="Sri Vishwa International Branded Dental Kit, Green Apple Shampoo, and Signature Soaps"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-4 text-[10px] uppercase tracking-[0.26em] text-warm-gray">
              <span>Complimentary Care Tray</span>
              <span className="text-champagne-dark">Dental Kit • Bath Care</span>
            </div>
          </div>
        </motion.div>

        {/* Numbered Editorial Amenities List */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-champagne" />
            <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
              <Sparkles className="h-3 w-3" />
              Thoughtful Essentials
            </p>
          </div>

          <h2 className="mt-5 font-serif text-4xl font-light leading-[1.08] text-obsidian sm:text-5xl">
            Complimentary In-Room{" "}
            <span className="italic text-champagne-dark">Care Kit</span>
          </h2>

          <p className="mt-5 text-[15px] font-light leading-[1.85] text-warm-gray">
            Every stay includes our custom-branded Sri Vishwa International
            toiletries tray prepared fresh by housekeeping — quiet, considered
            touches that elevate comfort from arrival to departure.
          </p>

          <div className="mt-10 divide-y divide-beige border-y border-beige">
            {ESSENTIAL_AMENITIES.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-5 py-5"
              >
                <span className="mt-1 font-serif text-xl italic text-champagne-dark">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-obsidian">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-light leading-relaxed text-warm-gray">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
