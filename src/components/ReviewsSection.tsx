"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
} from "lucide-react";
import type { GuestReview, SiteSettings } from "@/lib/types";

interface ReviewsSectionProps {
  reviews: GuestReview[];
  settings: SiteSettings;
}

export default function ReviewsSection({
  reviews,
  settings,
}: ReviewsSectionProps) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, reviews.length]);

  if (!reviews.length) return null;

  const current = reviews[idx] ?? reviews[0];

  return (
    <section
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-[#0F241D] py-24 text-ivory lg:py-32"
    >
      {/* Oversized Rating Watermark */}
      <span className="pointer-events-none absolute -right-10 bottom-0 select-none font-serif text-[16rem] font-light italic leading-none text-champagne/[0.045] lg:text-[26rem]">
        {settings.rating.toFixed(1)}
      </span>

      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-champagne">
                Guest Voices
              </p>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-light text-ivory sm:text-5xl lg:text-[56px]">
              Cherished by{" "}
              <span className="italic text-champagne-light">Our Guests</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 rounded-2xl border border-ivory/15 bg-charcoal-soft/75 px-6 py-3.5">
              <span className="font-serif text-4xl font-light text-champagne-light">
                {settings.rating.toFixed(1)}
              </span>
              <div className="text-xs">
                <div className="flex gap-1 text-champagne">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-champagne" />
                  ))}
                </div>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory/65">
                  {settings.reviewCount} Google Reviews
                </p>
              </div>
            </div>

            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-champagne/55 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-champagne-light transition-all hover:bg-champagne hover:text-obsidian"
            >
              Google Listing
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Spotlight Sliding Testimonial Stage */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 rounded-3xl border border-ivory/10 bg-charcoal-soft/55 p-8 backdrop-blur-sm sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-champagne">
                  0{idx + 1} / 0{reviews.length} — {current.highlight}
                </p>
                <blockquote className="mt-5 font-serif text-3xl font-light italic leading-[1.35] text-ivory sm:text-4xl lg:text-[42px]">
                  “{current.comment}”
                </blockquote>
                <p className="mt-6 text-xs uppercase tracking-[0.24em] text-ivory/55">
                  {current.guestName} • {current.source}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3 lg:col-span-3 lg:justify-end">
            <button
              onClick={() =>
                setIdx((prev) => (prev - 1 + reviews.length) % reviews.length)
              }
              aria-label="Previous review"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIdx((prev) => (prev + 1) % reviews.length)}
              aria-label="Next review"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 4 Highlight Pillar Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((rev, i) => (
            <button
              key={rev.id}
              onClick={() => setIdx(i)}
              className={`rounded-2xl border p-6 text-left transition-all duration-300 ${
                i === idx
                  ? "border-champagne/60 bg-charcoal-soft"
                  : "border-ivory/10 bg-transparent hover:border-ivory/25"
              }`}
            >
              <div className="flex gap-0.5 text-champagne">
                {Array.from({ length: rev.rating }).map((_, k) => (
                  <Star key={k} className="h-3 w-3 fill-champagne" />
                ))}
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-champagne-light">
                {rev.highlight}
              </p>
              <p className="mt-2 line-clamp-2 text-xs font-light leading-relaxed text-ivory/65">
                {rev.comment}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
