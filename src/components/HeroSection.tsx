"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
} from "lucide-react";
import { HERO_SLIDES } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

interface HeroSectionProps {
  settings: SiteSettings;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[index];
  const nextIndex = (index + 1) % HERO_SLIDES.length;
  const nextSlide = HERO_SLIDES[nextIndex];

  const goTo = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-obsidian"
    >
      {/* Parallax + Directional Curtain Slide Background */}
      <motion.div style={{ y: mediaY }} className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={current.src}
            custom={direction}
            initial={{
              clipPath:
                direction > 0
                  ? "inset(0% 0% 0% 100%)"
                  : "inset(0% 100% 0% 0%)",
              scale: 1.12,
            }}
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1.0,
            }}
            exit={{
              opacity: 0.35,
              scale: 1.04,
            }}
            transition={{
              clipPath: { duration: 1.15, ease: [0.76, 0, 0.24, 1] },
              scale: { duration: 6.2, ease: "easeOut" },
              opacity: { duration: 0.9 },
            }}
            className="absolute inset-0"
          >
            <img
              src={current.src}
              alt={current.caption}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Atmospheric Multi-Layer Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/35 to-obsidian/92" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(198,164,99,0.12),transparent_55%)]" />

      {/* Main Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-32 pt-36 sm:pt-40 lg:px-10 lg:pt-44"
      >
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.85 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-champagne/40 bg-obsidian/50 px-5 py-2 backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 text-champagne-light">
                <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                <span className="text-xs font-semibold tracking-[0.12em]">
                  {settings.rating.toFixed(1)}
                </span>
              </span>
              <span className="h-3 w-[1px] bg-ivory/25" />
              <span className="text-[10px] uppercase tracking-[0.26em] text-ivory/90">
                {settings.reviewCount} Verified Google Reviews
              </span>
            </motion.div>

            {/* Masked Line-by-Line Display Headline */}
            <h1 className="font-serif text-[clamp(3.2rem,7.2vw,6.4rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.95,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  Your Comfort.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 1.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block italic text-champagne-light"
                >
                  Our Hospitality.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.2 }}
              className="mt-7 max-w-xl text-[15px] font-light leading-[1.8] text-ivory/80 sm:text-base"
            >
              Experience exceptional comfort and warm hospitality in the heart
              of Shivamogga — crafted for calm evenings, spacious stays, and
              genuine local warmth.
            </motion.p>

            {/* Refined Showcase CTAs (No Booking Button) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.32 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#rooms"
                className="group inline-flex items-center gap-3 rounded-full bg-champagne px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian shadow-gold transition-all duration-300 hover:bg-champagne-light"
              >
                Explore Suites
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#gallery"
                className="rounded-full border border-ivory/40 bg-obsidian/30 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-champagne-light hover:text-champagne-light"
              >
                View Gallery
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 border-b border-champagne/50 pb-1 text-[11px] uppercase tracking-[0.22em] text-champagne-light transition-colors hover:border-ivory hover:text-ivory"
              >
                <Phone className="h-3.5 w-3.5" />
                {settings.phone}
              </a>
            </motion.div>
          </div>

          {/* Floating Next-Slide Preview Card (Desktop) */}
          <motion.button
            type="button"
            onClick={next}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="group hidden w-72 shrink-0 overflow-hidden rounded-2xl border border-ivory/15 bg-obsidian/60 p-2.5 text-left backdrop-blur-xl transition-all hover:border-champagne/60 lg:block"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <img
                src={nextSlide.src}
                alt={nextSlide.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-obsidian/65 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.22em] text-champagne-light">
                Up Next
              </span>
            </div>
            <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-champagne">
                  0{nextIndex + 1} / 0{HERO_SLIDES.length}
                </p>
                <p className="mt-0.5 font-serif text-lg text-ivory">
                  {nextSlide.label}
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all group-hover:border-champagne group-hover:bg-champagne group-hover:text-obsidian">
                <ChevronRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom Hairline Slide Indicator & Animated Scroll Cue */}
      <div className="absolute bottom-7 left-0 right-0 z-10 mx-auto flex max-w-[1400px] items-end justify-between px-5 lg:px-10">
        <div className="hidden items-center gap-4 md:flex">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              onClick={() => goTo(i)}
              className="group flex flex-col items-start gap-2"
            >
              <div className="h-[1px] w-14 overflow-hidden bg-ivory/25">
                <motion.div
                  key={`${i}-${index === i}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: i === index ? 1 : 0 }}
                  transition={{
                    duration: i === index ? 6.0 : 0.25,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-champagne-light"
                />
              </div>
              <span
                className={`text-[9px] uppercase tracking-[0.22em] transition-colors ${
                  i === index
                    ? "text-champagne-light"
                    : "text-ivory/45 group-hover:text-ivory/80"
                }`}
              >
                0{i + 1} {slide.label}
              </span>
            </button>
          ))}
        </div>

        {/* Center Pulsing Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to story"
          className="hidden flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-ivory/55 transition-colors hover:text-champagne-light xl:flex"
        >
          <span>Scroll</span>
          <span className="h-10 w-[1px] overflow-hidden bg-ivory/15">
            <span className="block h-full w-full animate-scroll-pulse bg-champagne" />
          </span>
        </a>

        <div className="flex w-full items-center justify-between md:w-auto md:gap-2.5">
          <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-light md:hidden">
            0{index + 1} / 0{HERO_SLIDES.length} — {current.label}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/45 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/45 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
