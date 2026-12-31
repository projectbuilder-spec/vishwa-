"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

interface HeroSectionProps {
  settings: SiteSettings;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-beige bg-ivory pt-36 pb-20 lg:pt-44 lg:pb-28"
    >
      {/* Subtle Architectural Texture & Ambient Glow */}
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-champagne/10 blur-[130px]" />
      <span className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 select-none font-serif text-[13rem] font-light italic leading-none tracking-tight text-champagne/[0.06] sm:text-[18rem] lg:text-[23rem]">
        SVI
      </span>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 text-center lg:px-10">
        {/* Eyebrow Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-champagne/50 bg-white/80 px-5 py-2 shadow-sm backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-1.5 text-obsidian">
            <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
            <span className="text-xs font-semibold tracking-[0.12em]">
              {settings.rating.toFixed(1)} / 5
            </span>
          </span>
          <span className="h-3 w-[1px] bg-beige" />
          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-warm-gray">
            {settings.reviewCount} Verified Google Reviews
          </span>
          <span className="hidden h-3 w-[1px] bg-beige sm:inline-block" />
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.24em] text-champagne-dark sm:inline-block">
            {settings.tagline}
          </span>
        </motion.div>

        {/* Monumental Pure-Typography Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-9 max-w-4xl font-serif text-[clamp(3.1rem,7.2vw,6.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-obsidian"
        >
          Your Comfort.
          <span className="block italic text-champagne-dark">
            Our Hospitality.
          </span>
        </motion.h1>

        {/* Decorative Champagne Rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 h-[1px] w-24 origin-center bg-champagne"
        />

        {/* Editorial Lodge Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-3xl space-y-4 text-center"
        >
          <p className="text-base font-normal leading-[1.85] text-charcoal sm:text-lg">
            Welcome to <span className="font-serif text-2xl font-medium text-obsidian">{settings.businessName}</span>,
            a calm, well-maintained lodge situated on Main Road directly behind
            the K.S.R.T.C Bus Stand in Milagatta, Shivamogga.
          </p>
          <p className="text-sm font-light leading-[1.9] text-warm-gray sm:text-[15px]">
            Created for families, business travellers, and visitors seeking
            genuine peace of mind, our lodge combines spotless rooms, warm cove
            lighting, modern attached bathrooms, complimentary in-room care
            essentials, and polite local hospitality — making every arrival in
            Shivamogga feel effortless and welcoming.
          </p>
        </motion.div>

        {/* Refined CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#rooms"
            className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light shadow-gold transition-all duration-300 hover:bg-champagne hover:text-obsidian"
          >
            Explore Suites
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#rates"
            className="rounded-full border border-charcoal/25 bg-white px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-all duration-300 hover:border-champagne hover:text-champagne-dark"
          >
            Compare Rates
          </a>
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 border-b border-champagne-dark/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:border-obsidian hover:text-champagne-dark"
          >
            <Phone className="h-3.5 w-3.5 text-champagne-dark" />
            {settings.phone}
          </a>
        </motion.div>

        {/* Hairline Key Property Facts Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 grid max-w-5xl grid-cols-2 divide-y divide-beige rounded-3xl border border-beige bg-white/80 shadow-sm backdrop-blur-sm md:grid-cols-4 md:divide-x md:divide-y-0"
        >
          <div className="px-6 py-6 text-center">
            <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-warm-gray">
              <Clock className="h-3 w-3 text-champagne-dark" />
              Check-In
            </p>
            <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
              {settings.checkIn}
            </p>
          </div>
          <div className="px-6 py-6 text-center">
            <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-warm-gray">
              <Clock className="h-3 w-3 text-champagne-dark" />
              Check-Out
            </p>
            <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
              {settings.checkOut}
            </p>
          </div>
          <div className="px-6 py-6 text-center">
            <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-warm-gray">
              <Star className="h-3 w-3 fill-champagne text-champagne" />
              Guest Rating
            </p>
            <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
              {settings.rating.toFixed(1)} / 5
            </p>
          </div>
          <div className="px-6 py-6 text-center">
            <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-warm-gray">
              <MapPin className="h-3 w-3 text-champagne-dark" />
              Landmark
            </p>
            <p className="mt-2 font-serif text-2xl font-medium text-obsidian">
              Behind K.S.R.T.C
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
