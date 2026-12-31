"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import LuxuryChrome from "@/components/LuxuryChrome";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SuitesShowcase from "@/components/SuitesShowcase";
import PartnerRatesSection from "@/components/PartnerRatesSection";
import LandscapeSlider from "@/components/LandscapeSlider";
import EssentialsSection from "@/components/EssentialsSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import MobileBottomNav from "@/components/MobileBottomNav";
import {
  FloatingConciergeDock,
  SignaturePillars,
} from "@/components/ConciergeFeatures";
import {
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_ROOMS,
  DEFAULT_SETTINGS,
  buildWhatsAppUrl,
} from "@/lib/data";
import {
  loadGallery,
  loadReviews,
  loadRooms,
  loadSettings,
} from "@/lib/store";
import type {
  GalleryPhoto,
  GuestReview,
  Room,
  SiteSettings,
} from "@/lib/types";

export default function HomePage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [rooms, setRooms] = useState<Room[]>(DEFAULT_ROOMS);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(DEFAULT_GALLERY);
  const [reviews, setReviews] = useState<GuestReview[]>(DEFAULT_REVIEWS);

  useEffect(() => {
    setSettings(loadSettings());
    setRooms(loadRooms());
    setGallery(loadGallery());
    setReviews(loadReviews().filter((r) => r.featured));
  }, []);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <main className="min-h-screen bg-ivory pb-20 md:pb-0">
      <LuxuryChrome />

      <Navbar settings={settings} />

      <HeroSection settings={settings} />

      <SignaturePillars settings={settings} />

      <AboutSection settings={settings} />

      <SuitesShowcase rooms={rooms} settings={settings} />

      <LandscapeSlider />

      <EssentialsSection />

      <PartnerRatesSection />

      <GallerySection photos={gallery} />

      <ReviewsSection reviews={reviews} settings={settings} />

      {/* Location & Directions */}
      <section id="location" className="bg-ivory py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-dark">
                Location & Arrival
              </p>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-light leading-[1.08] text-obsidian sm:text-5xl">
              In the Heart of{" "}
              <span className="italic text-champagne-dark">Shivamogga</span>
            </h2>
            <p className="mt-6 flex items-start gap-3 text-sm font-light leading-[1.85] text-warm-gray">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne-dark" />
              <span>{settings.address}</span>
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-light transition-all hover:bg-champagne hover:text-obsidian"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-7 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-obsidian transition-all hover:border-champagne"
              >
                <Phone className="h-3.5 w-3.5 text-champagne-dark" />
                Call Property
              </a>
            </div>

            <div className="mt-9 rounded-2xl border border-beige bg-cream/65 p-6 text-xs leading-relaxed text-warm-gray">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian">
                Direct Transport Access
              </p>
              <p className="mt-2 font-light">
                Located directly behind K.S.R.T.C Bus Stand on Main Road,
                Milagatta — effortless arrival whether travelling by bus or
                private vehicle.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="map-luxury h-[400px] overflow-hidden rounded-3xl border border-beige shadow-luxury md:h-[480px]">
              <iframe
                title="Sri Vishwa International Location Map"
                src="https://www.google.com/maps?q=Sri+Vishwa+International+Milagatta+Shivamogga+Karnataka+577201&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Monumental Luxury Footer */}
      <footer className="relative overflow-hidden bg-[#0F241D] pt-20 pb-12 text-ivory/80">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-10 border-b border-ivory/10 pb-14 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
                {settings.tagline}
              </p>
              <p className="mt-3 font-serif text-4xl font-light text-ivory sm:text-5xl">
                {settings.businessName}
              </p>
              <p className="mt-4 max-w-md text-xs font-light leading-relaxed text-ivory/55">
                {settings.address}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
              <a
                href={buildWhatsAppUrl({ whatsapp: settings.whatsapp })}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-2.5 text-ivory/85 transition-colors hover:border-champagne hover:text-champagne-light"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-2.5 text-ivory/85 transition-colors hover:border-champagne hover:text-champagne-light"
              >
                <Phone className="h-3.5 w-3.5" />
                {settings.phone}
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-champagne/40 px-5 py-2.5 text-champagne-light transition-colors hover:bg-champagne hover:text-obsidian"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Owner Portal
              </Link>
            </div>
          </div>

          <div className="mt-10 overflow-hidden text-center">
            <p className="select-none font-serif text-[clamp(3.2rem,11vw,10rem)] font-light italic leading-none tracking-tight text-ivory/[0.045]">
              Sri Vishwa
            </p>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 text-[10px] uppercase tracking-[0.24em] text-ivory/40 sm:flex-row">
            <span>© {new Date().getFullYear()} {settings.businessName}</span>
            <span>Shivamogga • Karnataka</span>
          </div>
        </div>
      </footer>

      <FloatingConciergeDock settings={settings} />

      <MobileBottomNav settings={settings} />
      </main>
    </MotionConfig>
  );
}
