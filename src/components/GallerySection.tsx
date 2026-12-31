"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filtered =
    activeCat === "All"
      ? photos
      : photos.filter((p) => p.category === activeCat);

  const close = () => setSelectedIndex(null);
  const next = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  const prev = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );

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

  return (
    <section id="gallery" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
              Photo Gallery
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal md:text-5xl">
              Inside Sri Vishwa International
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all ${
                  activeCat === cat
                    ? "bg-charcoal text-champagne-light"
                    : "border border-beige bg-white text-warm-gray hover:border-champagne hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((photo, idx) => (
            <motion.button
              layout
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream text-left"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-light">
                  {photo.category}
                </p>
                <p className="mt-1 font-serif text-xl">{photo.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox with Swipe Support */}
      <AnimatePresence>
        {selectedIndex !== null && filtered[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md"
            onClick={close}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (diff > 60) prev();
              if (diff < -60) next();
              setTouchStartX(null);
            }}
          >
            <button
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/50 text-ivory hover:border-champagne hover:text-champagne md:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={filtered[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.96, x: 18 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: -18 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
            >
              <img
                src={filtered[selectedIndex].imageUrl}
                alt={filtered[selectedIndex].title}
                className="max-h-[72vh] w-full rounded-2xl object-contain"
              />
              <div className="mt-4 text-center text-ivory">
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  {filtered[selectedIndex].category} • {selectedIndex + 1} /{" "}
                  {filtered.length}
                </p>
                <p className="mt-1 font-serif text-2xl">
                  {filtered[selectedIndex].title}
                </p>
                <p className="mt-1 text-xs text-ivory/70">
                  {filtered[selectedIndex].caption}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/50 text-ivory hover:border-champagne hover:text-champagne md:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
