"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LANDSCAPE_ITEMS = [
  {
    src: "/images/hero-night.jpg",
    tag: "Architecture",
    title: "Radiant Evening Presence",
    subtitle: "Warm golden illumination welcoming arrivals through the evening.",
  },
  {
    src: "/images/room-family.jpg",
    tag: "Family Suite",
    title: "Generous Triple Living",
    subtitle: "Thoughtfully spaced beds paired with ambient cove lighting.",
  },
  {
    src: "/images/room-twin.jpg",
    tag: "Refined Calm",
    title: "Crisp Twin Serenity",
    subtitle: "Rich wooden headboards and warm champagne quilted runners.",
  },
  {
    src: "/images/reception.jpg",
    tag: "Arrival",
    title: "Timber Reception Lobby",
    subtitle: "Attentive local hospitality behind Shivamogga K.S.R.T.C Stand.",
  },
  {
    src: "/images/entrance-stairs.jpg",
    tag: "Welcome",
    title: "Coffered Grand Staircase",
    subtitle: "Architectural warmth from the very first step inside.",
  },
  {
    src: "/images/bathroom-marble.jpg",
    tag: "Refresh",
    title: "Stone-Finish Bath Spaces",
    subtitle: "Spotless marble-patterned interiors and warm wooden detailing.",
  },
];

const MARQUEE_ROW_ONE = [
  "Sri Vishwa International",
  "4.8 ★ Google Rated",
  "Milagatta • Shivamogga",
  "Behind K.S.R.T.C Bus Stand",
  "Check-In 2:00 PM",
  "Check-Out 12:00 PM",
];

const MARQUEE_ROW_TWO = [
  "A Unit of Sri SS Groups",
  "Spacious Clean Rooms",
  "Warm Local Hospitality",
  "Signature Dental Care Kit",
  "69 Verified Reviews",
  "Effortless Arrival",
];

export default function LandscapeSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle horizontal scroll-linked drift for true cinematic parallax motion
  const trackShiftX = useTransform(scrollYProgress, [0, 1], [36, -36]);

  const scrollToSlide = (idx: number) => {
    const clamped = (idx + LANDSCAPE_ITEMS.length) % LANDSCAPE_ITEMS.length;
    setActiveSlide(clamped);
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const child = scroller.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const center = scroller.scrollLeft + scroller.clientWidth / 2;
    let closest = 0;
    let minDist = Number.POSITIVE_INFINITY;
    Array.from(scroller.children).forEach((el, i) => {
      const node = el as HTMLElement;
      const nodeCenter = node.offsetLeft + node.clientWidth / 2;
      const d = Math.abs(center - nodeCenter);
      if (d < minDist) {
        minDist = d;
        closest = i;
      }
    });
    setActiveSlide(closest);
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F241D] py-24 text-ivory lg:py-32"
    >
      {/* Drifting Ambient Champagne Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-champagne/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[380px] w-[380px] rounded-full bg-champagne/8 blur-[130px]" />

      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 px-5 md:flex-row md:items-end lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-champagne" />
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-champagne">
              Panoramic Exhibition
            </p>
          </div>
          <h2 className="mt-5 font-serif text-4xl font-light tracking-tight text-ivory sm:text-5xl lg:text-[58px]">
            Moments in{" "}
            <span className="italic text-champagne-light">Motion</span>
          </h2>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden text-right sm:block">
            <p className="text-[9px] uppercase tracking-[0.28em] text-ivory/50">
              Currently Viewing
            </p>
            <p className="font-serif text-2xl text-champagne-light">
              0{activeSlide + 1}
              <span className="mx-1.5 text-ivory/30">/</span>
              <span className="text-base text-ivory/50">
                0{LANDSCAPE_ITEMS.length}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => scrollToSlide(activeSlide - 1)}
              aria-label="Slide left"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollToSlide(activeSlide + 1)}
              aria-label="Slide right"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Landscape Parallax Track */}
      <motion.div style={{ x: trackShiftX }} className="mt-14">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 lg:gap-8 lg:px-14"
        >
          {LANDSCAPE_ITEMS.map((item, idx) => {
            const isActive = idx === activeSlide;
            return (
              <motion.article
                key={item.src}
                onClick={() => scrollToSlide(idx)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.06 }}
                className={`group relative h-[360px] w-[86vw] shrink-0 cursor-pointer snap-center overflow-hidden rounded-3xl border transition-all duration-700 sm:w-[70vw] md:h-[480px] lg:w-[62vw] ${
                  isActive
                    ? "border-champagne/45 shadow-luxury-dark"
                    : "border-ivory/10 opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-out ${
                    isActive
                      ? "scale-[1.02] group-hover:scale-[1.06]"
                      : "scale-100 group-hover:scale-[1.04]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-7 bg-champagne" />
                    <span className="text-[10px] uppercase tracking-[0.28em] text-champagne-light">
                      0{idx + 1} • {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-light text-ivory sm:text-5xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm font-light leading-relaxed text-ivory/75">
                    {item.subtitle}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>

      {/* Progress Dots */}
      <div className="mx-auto mt-2 flex max-w-[1400px] items-center justify-center gap-2.5 px-5">
        {LANDSCAPE_ITEMS.map((item, idx) => (
          <button
            key={item.src}
            aria-label={`View slide ${idx + 1}: ${item.title}`}
            onClick={() => scrollToSlide(idx)}
            className={`h-[2px] rounded-full transition-all duration-500 ${
              idx === activeSlide
                ? "w-12 bg-champagne"
                : "w-4 bg-ivory/25 hover:bg-ivory/50"
            }`}
          />
        ))}
      </div>

      {/* Opposing Double-Row Luxury Sliding Marquee */}
      <div className="pause-on-hover mt-20 space-y-3 border-y border-ivory/10 py-6">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-10 font-serif text-2xl font-light italic tracking-wide text-ivory/70 sm:text-3xl">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((text, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {text}
                <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-reverse items-center gap-10 text-[10px] uppercase tracking-[0.38em] text-champagne-light/70">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((text, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {text}
                <span className="h-1 w-1 rounded-full bg-champagne/70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
