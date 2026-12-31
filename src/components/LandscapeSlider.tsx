"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LANDSCAPE_ITEMS = [
  {
    src: "/images/hero-night.jpg",
    tag: "Architecture",
    title: "Radiant Evening Presence",
    subtitle: "Warm golden illumination welcoming arrivals day and night.",
  },
  {
    src: "/images/room-family.jpg",
    tag: "Family Comfort",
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
    title: "Warm Reception Desk",
    subtitle: "Attentive local hospitality behind Shivamogga K.S.R.T.C Stand.",
  },
  {
    src: "/images/bathroom-shower.jpg",
    tag: "Wellness",
    title: "Modern Rain-Shower Bath",
    subtitle: "Stone-textured finishes and spotless hygiene standards.",
  },
];

export default function LandscapeSlider() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const slide = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    const distance = scrollerRef.current.clientWidth * 0.72;
    scrollerRef.current.scrollBy({ left: dir * distance, behavior: "smooth" });
  };

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-charcoal py-20 text-ivory lg:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-champagne/10 blur-[120px]" />

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">
            Panoramic Experience
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ivory md:text-5xl">
            Moments in <span className="italic text-champagne-light">Motion</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => slide(-1)}
            aria-label="Slide left"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-charcoal"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => slide(1)}
            aria-label="Slide right"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-charcoal"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Landscape Track */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 lg:px-8"
      >
        {LANDSCAPE_ITEMS.map((item, idx) => (
          <motion.article
            key={item.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
            className="group relative h-[360px] w-[85vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-ivory/10 sm:w-[68vw] md:h-[440px] lg:w-[58vw]"
          >
            <img
              src={item.src}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
              <span className="inline-block rounded-full border border-champagne/50 bg-charcoal/45 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-champagne-light backdrop-blur-sm">
                0{idx + 1} • {item.tag}
              </span>
              <h3 className="mt-3 font-serif text-3xl text-ivory md:text-4xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-lg text-sm font-light text-ivory/80">
                {item.subtitle}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Sliding Champagne Marquee */}
      <div className="mt-14 overflow-hidden border-y border-ivory/10 py-4">
        <div className="flex w-max animate-marquee items-center gap-12 text-xs uppercase tracking-[0.32em] text-champagne-light/75">
          {[
            "Sri Vishwa International",
            "4.8 ★ Google Rating",
            "Behind K.S.R.T.C Bus Stand",
            "Milagatta • Shivamogga",
            "Check-In 2:00 PM",
            "Check-Out 12:00 PM",
            "Sri Vishwa International",
            "4.8 ★ Google Rating",
            "Behind K.S.R.T.C Bus Stand",
            "Milagatta • Shivamogga",
          ].map((text, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap">
              {text}
              <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
