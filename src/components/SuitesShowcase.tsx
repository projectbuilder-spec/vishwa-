"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Users,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";
import type { Room, SiteSettings } from "@/lib/types";

interface SuitesShowcaseProps {
  rooms: Room[];
  settings: SiteSettings;
}

export default function SuitesShowcase({ rooms, settings }: SuitesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [detailRoom, setDetailRoom] = useState<Room | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  if (!rooms.length) return null;

  const active = rooms[activeIndex] ?? rooms[0];

  const select = (idx: number) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const next = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % rooms.length);
  };

  const prev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  return (
    <section
      id="rooms"
      className="relative overflow-hidden bg-cream/70 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
                Accommodation Collection
              </p>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-light text-obsidian sm:text-5xl lg:text-[56px]">
              Signature Rooms &{" "}
              <span className="italic text-champagne-dark">Suites</span>
            </h2>
          </div>

          {/* Animated Category Selector Tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-beige pb-2">
            {rooms.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => select(idx)}
                className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  idx === activeIndex
                    ? "text-obsidian"
                    : "text-warm-gray hover:text-obsidian"
                }`}
              >
                <span className="mr-1.5 text-[9px] text-champagne-dark">
                  0{idx + 1}
                </span>
                {room.category.replace(" Room", "")}
                {idx === activeIndex && (
                  <motion.span
                    layoutId="suite-tab-underline"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute bottom-[-9px] left-0 right-0 h-[2px] bg-champagne"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Cinematic Sliding Stage */}
        <div
          className="relative mt-12 overflow-hidden rounded-3xl border border-beige bg-ivory shadow-luxury"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (dx > 55) prev();
            if (dx < -55) next();
            setTouchStartX(null);
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Column with Sliding Clip-Path Curtain */}
            <div className="relative aspect-[16/11] overflow-hidden bg-obsidian lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={active.id}
                  custom={direction}
                  initial={{
                    clipPath:
                      direction > 0
                        ? "inset(0% 0% 0% 100%)"
                        : "inset(0% 100% 0% 0%)",
                    scale: 1.08,
                  }}
                  animate={{
                    clipPath: "inset(0% 0% 0% 0%)",
                    scale: 1.0,
                  }}
                  exit={{
                    opacity: 0.25,
                    scale: 1.03,
                  }}
                  transition={{
                    clipPath: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                    scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={active.imageUrl}
                    alt={active.name}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />

              {/* Slide Number Badge */}
              <div className="absolute left-6 top-6 rounded-full border border-ivory/25 bg-obsidian/55 px-4 py-1.5 text-[10px] uppercase tracking-[0.26em] text-champagne-light backdrop-blur-md">
                0{activeIndex + 1} / 0{rooms.length} • {active.category}
              </div>

              {/* Navigation Arrows */}
              <div className="absolute bottom-6 right-6 flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous suite"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-obsidian/55 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next suite"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-obsidian/55 text-ivory backdrop-blur-md transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Editorial Info Column */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: direction > 0 ? 22 : -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -18 : 18 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-champagne-dark">
                    {active.available ? "Currently Available" : "Limited Availability"}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl font-light text-obsidian sm:text-[44px]">
                    {active.name}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-5 border-y border-beige py-4 text-xs text-warm-gray">
                    <span className="inline-flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-champagne-dark" />
                      {active.bedType}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-champagne-dark" />
                      {active.occupancy}
                    </span>
                  </div>

                  <p className="mt-6 text-sm font-light leading-[1.85] text-warm-gray">
                    {active.description}
                  </p>

                  <div className="mt-6 space-y-2">
                    {active.amenities.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs text-charcoal"
                      >
                        <Check className="h-3.5 w-3.5 text-champagne-dark" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Footer Actions (Zero Booking Button — Discovery & Direct Concierge Only) */}
              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.24em] text-warm-gray">
                    Published Tariff
                  </p>
                  <p className="font-serif text-2xl font-medium text-obsidian">
                    {active.pricePerNight
                      ? `₹${active.pricePerNight.toLocaleString("en-IN")} / night`
                      : "Compare Rates Below"}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setDetailRoom(active)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-light transition-all hover:bg-champagne hover:text-obsidian"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href="#rates"
                    className="rounded-full border border-beige px-5 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal transition-all hover:border-champagne"
                  >
                    Rates
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Card Thumbnail Index Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {rooms.map((room, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={room.id}
                onClick={() => select(idx)}
                className={`group overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-champagne bg-ivory shadow-gold"
                    : "border-beige/80 bg-ivory/60 hover:border-champagne/60"
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-charcoal">
                  <img
                    src={room.imageUrl}
                    alt={room.name}
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      isActive ? "scale-105" : "group-hover:scale-105"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between px-1 pb-1 pt-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-champagne-dark">
                      0{idx + 1}
                    </p>
                    <p className="font-serif text-lg text-obsidian">{room.name}</p>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-colors ${
                      isActive
                        ? "text-champagne-dark"
                        : "text-warm-gray/50 group-hover:text-obsidian"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Suite Details Modal (Read-Only Showcase + Direct Concierge Contact) */}
      <AnimatePresence>
        {detailRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailRoom(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-beige bg-ivory shadow-luxury-dark"
            >
              <button
                onClick={() => setDetailRoom(null)}
                aria-label="Close room details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/70 text-ivory backdrop-blur-sm transition-colors hover:bg-champagne hover:text-obsidian"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-[16/9] overflow-hidden bg-obsidian">
                <img
                  src={detailRoom.imageUrl}
                  alt={detailRoom.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-dark">
                  {detailRoom.category}
                </p>
                <h3 className="mt-2 font-serif text-4xl font-light text-obsidian">
                  {detailRoom.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-5 text-xs text-warm-gray">
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-champagne-dark" />
                    {detailRoom.bedType}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-champagne-dark" />
                    {detailRoom.occupancy}
                  </span>
                </div>
                <p className="mt-5 text-sm font-light leading-[1.8] text-warm-gray">
                  {detailRoom.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {detailRoom.amenities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-beige bg-white px-3.5 py-1.5 text-[11px] text-charcoal"
                    >
                      {a}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.24em] text-warm-gray">
                      Tariff Information
                    </p>
                    <p className="font-serif text-2xl text-obsidian">
                      {detailRoom.pricePerNight
                        ? `₹${detailRoom.pricePerNight.toLocaleString("en-IN")} / night`
                        : "Available via partner platforms & desk"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-light hover:bg-champagne hover:text-obsidian"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call Desk
                    </a>
                    <a
                      href={buildWhatsAppUrl({
                        whatsapp: settings.whatsapp,
                        message: `Hello Sri Vishwa International, I would like details about the ${detailRoom.name}.`,
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-5 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian hover:border-champagne"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-champagne-dark" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
