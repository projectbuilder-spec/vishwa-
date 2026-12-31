"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Phone, Star } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

interface HeroSectionProps {
  settings: SiteSettings;
  onBookClick: () => void;
}

export default function HeroSection({
  settings,
  onBookClick,
}: HeroSectionProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[index];
  const next = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-charcoal"
    >
      {/* Crossfading Ken Burns Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.src}
          initial={{ opacity: 0.25, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0.2, scale: 1.03 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.src}
            alt={current.caption}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-32 lg:px-8 lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Rating Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-champagne/40 bg-charcoal/55 px-4 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1 text-champagne-light">
              <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
              <span className="text-xs font-semibold tracking-wider">
                {settings.rating.toFixed(1)}
              </span>
            </div>
            <span className="h-3 w-px bg-ivory/25" />
            <span className="text-xs tracking-wider text-ivory/90">
              {settings.reviewCount} Guest Reviews
            </span>
          </div>

          <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            Your Comfort.
            <br />
            <span className="italic text-champagne-light">
              Our Hospitality.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg">
            Experience exceptional comfort and warm hospitality in the heart of
            Shivamogga.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onBookClick}
              className="rounded-full bg-champagne px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-light shadow-gold"
            >
              Book Your Stay
            </button>
            <a
              href="#rooms"
              className="rounded-full border border-ivory/45 bg-charcoal/30 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-champagne-light hover:text-champagne-light"
            >
              Explore Rooms
            </a>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-charcoal/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-champagne-light backdrop-blur-sm transition-all hover:bg-champagne/15"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Slide Controls & Caption */}
      <div className="absolute bottom-8 left-0 right-0 z-10 mx-auto hidden max-w-7xl items-end justify-between px-8 md:flex">
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              onClick={() => setIndex(i)}
              className="group flex flex-col items-start gap-1.5"
            >
              <div className="h-0.5 w-14 overflow-hidden rounded-full bg-ivory/25">
                <motion.div
                  initial={false}
                  animate={{
                    width: i === index ? "100%" : "0%",
                  }}
                  transition={{ duration: i === index ? 5.8 : 0.3, ease: "linear" }}
                  className="h-full bg-champagne"
                />
              </div>
              <span
                className={`text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  i === index
                    ? "text-champagne-light"
                    : "text-ivory/50 group-hover:text-ivory/80"
                }`}
              >
                0{i + 1} {slide.label}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/40 text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:text-champagne"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/40 text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:text-champagne"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
