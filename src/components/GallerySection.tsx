"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryCategory, GalleryPhoto } from "@/lib/types";

interface GallerySectionProps {
  photos: GalleryPhoto[];
}

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Exterior",
  "Rooms",
  "Bathrooms",
  "Reception",
  "Amenities",
];

export default function GallerySection({ photos }: GallerySectionProps) {
  const [activeCat, setActiveCat] = useState<"All" | GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filtered =
    activeCat === "All"
      ? photos
      : photos.filter((p) => p.category === activeCat);

  const close = () => setSelectedIndex(null);
  const next = () => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  };
  const prev = () => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Curated editorial spans for asymmetric gallery when viewing "All"
  const getSpanClass = (idx: number) => {
    if (activeCat !== "All") return "aspect-[4/3]";
    if (idx === 0) return "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto";
    if (idx === 5) return "md:col-span-2 aspect-[16/9]";
    return "aspect-[4/3]";
  };

  return (
    <section id="gallery" className="bg-ivory py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
                Visual Archive
              </p>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-light text-obsidian sm:text-5xl lg:text-[56px]">
              Inside{" "}
              <span className="italic text-champagne-dark">
                Sri Vishwa International
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-beige pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCat(cat);
                  setSelectedIndex(null);
                }}
                className={`relative pb-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                  activeCat === cat
                    ? "text-obsidian"
                    : "text-warm-gray hover:text-obsidian"
                }`}
              >
                {cat}
                {activeCat === cat && (
                  <motion.span
                    layoutId="gallery-filter-underline"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute bottom-[-9px] left-0 right-0 h-[2px] bg-champagne"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[260px]">
          {filtered.map((photo, idx) => (
            <motion.button
              layout
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.06 }}
              onClick={() => {
                setDirection(1);
                setSelectedIndex(idx);
              }}
              className={`group relative overflow-hidden rounded-2xl bg-cream text-left shadow-sm ${getSpanClass(idx)}`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="h-full w-full object-cover object-center transition-transform duration-[1000ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-obsidian/45 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <p className="text-[9px] uppercase tracking-[0.26em] text-champagne-light">
                  {String(idx + 1).padStart(2, "0")} • {photo.category}
                </p>
                <p className="mt-1 font-serif text-xl font-light sm:text-2xl">
                  {photo.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Sliding Filmstrip Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && filtered[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[85] flex flex-col items-center justify-between bg-obsidian/96 p-5 backdrop-blur-xl"
            onClick={close}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (diff > 55) prev();
              if (diff < -55) next();
              setTouchStartX(null);
            }}
          >
            {/* Top Bar */}
            <div className="flex w-full max-w-6xl items-center justify-between text-ivory">
              <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-light">
                {filtered[selectedIndex].category} •{" "}
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
              </p>
              <button
                onClick={close}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Center Stage */}
            <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center py-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/60 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={filtered[selectedIndex].id}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 48 : -48,
                    scale: 0.98,
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -48 : 48,
                    scale: 0.98,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[66vh] max-w-4xl flex-col items-center text-center"
                >
                  <img
                    src={filtered[selectedIndex].imageUrl}
                    alt={filtered[selectedIndex].title}
                    className="max-h-[56vh] w-auto rounded-2xl object-contain shadow-luxury-dark"
                  />
                  <h3 className="mt-4 font-serif text-3xl font-light text-ivory">
                    {filtered[selectedIndex].title}
                  </h3>
                  <p className="mt-1 text-xs font-light text-ivory/65">
                    {filtered[selectedIndex].caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/60 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Thumbnail Filmstrip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar flex max-w-full gap-2 overflow-x-auto py-2"
            >
              {filtered.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setDirection(i > selectedIndex ? 1 : -1);
                    setSelectedIndex(i);
                  }}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                    i === selectedIndex
                      ? "border-champagne opacity-100 scale-105"
                      : "border-transparent opacity-45 hover:opacity-80"
                  }`}
                >
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
