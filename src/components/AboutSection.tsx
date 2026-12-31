"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Clock, MapPin, Star } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export default function AboutSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const leftImgY = useTransform(smoothProgress, [0, 1], [24, -24]);
  const rightImgY = useTransform(smoothProgress, [0, 1], [-18, 28]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory py-28 lg:py-36"
    >
      {/* Faint Architectural Watermark */}
      <span className="pointer-events-none absolute -right-12 top-10 select-none font-serif text-[14rem] italic leading-none text-champagne/[0.05] lg:text-[22rem]">
        SVI
      </span>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 px-5 lg:grid-cols-12 lg:px-10">
        {/* Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-champagne" />
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
              {settings.tagline}
            </p>
          </div>

          <h2 className="mt-6 font-serif text-4xl font-light leading-[1.08] text-obsidian sm:text-5xl lg:text-[54px]">
            A Comfortable Stay in{" "}
            <span className="italic text-champagne-dark">Shivamogga</span>
          </h2>

          <p className="mt-7 text-[15px] font-light leading-[1.85] text-warm-gray">
            Situated on Main Road just behind the K.S.R.T.C Bus Stand in
            Milagatta, {settings.businessName} offers thoughtfully maintained
            accommodation paired with warm, attentive hospitality. Designed for
            families, professionals, and travellers alike, every detail invites
            calm rest and effortless arrival.
          </p>

          {/* Hairline Facts Strip */}
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-beige pt-8 sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.26em] text-warm-gray">
                <Clock className="h-3 w-3 text-champagne-dark" />
                Check-in
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
                {settings.checkIn}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.26em] text-warm-gray">
                <Clock className="h-3 w-3 text-champagne-dark" />
                Check-out
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
                {settings.checkOut}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.26em] text-warm-gray">
                <Star className="h-3 w-3 fill-champagne text-champagne" />
                Google Rated
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
                {settings.rating.toFixed(1)}
                <span className="ml-1 text-sm font-sans font-light text-warm-gray">
                  / 5 ({settings.reviewCount})
                </span>
              </p>
            </div>
          </div>

          <div className="mt-9 flex items-start gap-2.5 border-t border-beige/70 pt-6 text-xs leading-relaxed text-warm-gray">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
            <span>{settings.address}</span>
          </div>
        </motion.div>

        {/* Opposing Scroll-Parallax Photo Composition */}
        <div className="relative grid grid-cols-12 items-start gap-5 lg:col-span-7">
          <motion.div
            style={{ y: leftImgY }}
            className="col-span-7 overflow-hidden rounded-2xl shadow-luxury"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
              <img
                src="/images/reception.jpg"
                alt="Sri Vishwa International Timber Reception Desk"
                className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="bg-obsidian px-5 py-3.5 text-ivory">
              <p className="text-[9px] uppercase tracking-[0.28em] text-champagne">
                01 • Arrival
              </p>
              <p className="mt-0.5 font-serif text-lg">Warm Reception Lobby</p>
            </div>
          </motion.div>

          <motion.div
            style={{ y: rightImgY }}
            className="col-span-5 mt-12 space-y-5"
          >
            <div className="overflow-hidden rounded-2xl shadow-luxury">
              <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                <img
                  src="/images/exterior-day-1.jpg"
                  alt="Sri Vishwa International Daytime Elevation"
                  className="h-full w-full object-cover object-top transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-beige bg-cream/60 p-5">
              <p className="font-serif text-3xl italic text-champagne-dark">
                “Warmth at every threshold.”
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-warm-gray">
                Milagatta • Main Road
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
