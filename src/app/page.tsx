"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BedDouble,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BookingBar from "@/components/BookingBar";
import LandscapeSlider from "@/components/LandscapeSlider";
import PartnerRatesSection from "@/components/PartnerRatesSection";
import GallerySection from "@/components/GallerySection";
import BookingModal from "@/components/BookingModal";
import MobileBottomNav from "@/components/MobileBottomNav";
import {
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_ROOMS,
  DEFAULT_SETTINGS,
  ESSENTIAL_AMENITIES,
  buildWhatsAppUrl,
} from "@/lib/data";
import {
  loadGallery,
  loadReviews,
  loadRooms,
  loadSettings,
} from "@/lib/store";
import type { GalleryPhoto, GuestReview, Room, SiteSettings } from "@/lib/types";

export default function HomePage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [rooms, setRooms] = useState<Room[]>(DEFAULT_ROOMS);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(DEFAULT_GALLERY);
  const [reviews, setReviews] = useState<GuestReview[]>(DEFAULT_REVIEWS);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSeed, setBookingSeed] = useState<{
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    rooms?: number;
    roomCategory?: string;
  }>({});
  const [detailRoom, setDetailRoom] = useState<Room | null>(null);

  useEffect(() => {
    setSettings(loadSettings());
    setRooms(loadRooms());
    setGallery(loadGallery());
    setReviews(loadReviews().filter((r) => r.featured));
  }, []);

  const openBooking = (data = {}) => {
    setBookingSeed(data);
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-ivory pb-20 md:pb-0">
      <Navbar settings={settings} onBookClick={() => openBooking()} />

      <HeroSection settings={settings} onBookClick={() => openBooking()} />

      <BookingBar
        settings={settings}
        onCheckAvailability={(data) => openBooking(data)}
      />

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
              Welcome to Milagatta
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-charcoal md:text-5xl">
              A Comfortable Stay in Shivamogga
            </h2>
            <p className="mt-6 text-base leading-relaxed text-warm-gray">
              Situated conveniently on Main Road behind the K.S.R.T.C Bus Stand
              in Milagatta, {settings.businessName} combines clean, thoughtfully
              maintained accommodation with genuine warmth and local
              hospitality. Whether you are travelling for family visits, work,
              or exploring Shivamogga, every stay is shaped around restful
              comfort and welcoming service.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-beige bg-white p-4">
                <Clock className="h-4 w-4 text-champagne-dark" />
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-warm-gray">
                  Check-in
                </p>
                <p className="mt-0.5 font-serif text-xl text-charcoal">
                  {settings.checkIn}
                </p>
              </div>
              <div className="rounded-2xl border border-beige bg-white p-4">
                <Clock className="h-4 w-4 text-champagne-dark" />
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-warm-gray">
                  Check-out
                </p>
                <p className="mt-0.5 font-serif text-xl text-charcoal">
                  {settings.checkOut}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-beige bg-white p-4 sm:col-span-1">
                <Star className="h-4 w-4 fill-champagne text-champagne" />
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-warm-gray">
                  Google Rating
                </p>
                <p className="mt-0.5 font-serif text-xl text-charcoal">
                  {settings.rating.toFixed(1)} / 5
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4 lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl shadow-luxury">
              <img
                src="/images/reception.jpg"
                alt="Sri Vishwa International Reception"
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl shadow-luxury">
              <img
                src="/images/entrance-stairs.jpg"
                alt="Entrance Staircase"
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rooms & Accommodation */}
      <section id="rooms" className="bg-cream/65 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
                Accommodation
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal md:text-5xl">
                Rooms & Suites
              </h2>
            </div>
            <p className="max-w-md text-sm text-warm-gray">
              Tariffs and live availability are configured by the property
              owner. Select a room to view details or send an instant booking
              enquiry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {rooms.map((room, idx) => (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-beige bg-ivory shadow-sm transition-all duration-500 hover:shadow-luxury"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <img
                    src={room.imageUrl}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-charcoal/75 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne-light backdrop-blur-sm">
                    {room.category}
                  </div>
                  <div
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] backdrop-blur-sm ${
                      room.available
                        ? "bg-emerald-900/75 text-emerald-100"
                        : "bg-red-900/75 text-red-100"
                    }`}
                  >
                    {room.available ? "Available" : "Sold Out"}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-3xl text-charcoal">
                        {room.name}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-warm-gray">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="h-3.5 w-3.5 text-champagne-dark" />
                          {room.bedType}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-champagne-dark" />
                          {room.occupancy}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-warm-gray">
                        Per Night
                      </p>
                      <p className="font-serif text-2xl font-medium text-charcoal">
                        {room.pricePerNight
                          ? `₹${room.pricePerNight.toLocaleString("en-IN")}`
                          : "On Request"}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-warm-gray">
                    {room.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {room.amenities.slice(0, 4).map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-full border border-beige bg-white px-3 py-1 text-[11px] text-charcoal-soft"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <button
                      onClick={() =>
                        openBooking({ roomCategory: room.category })
                      }
                      className="flex-1 rounded-full bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light transition-all hover:bg-champagne hover:text-charcoal"
                    >
                      Book This Room
                    </button>
                    <button
                      onClick={() => setDetailRoom(room)}
                      className="rounded-full border border-beige bg-white px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition-all hover:border-champagne"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Booking Partner Rates */}
      <PartnerRatesSection />

      {/* Exceptional Landscape & Sliding Animation Showcase */}
      <LandscapeSlider />

      {/* Dedicated Complimentary Amenities & Dental Kit Section */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-beige bg-white p-3 shadow-luxury">
              <img
                src="/images/amenities-kit.jpg"
                alt="Sri Vishwa International Branded Dental Kit, Green Apple Shampoo, and Signature Soaps"
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
              <Sparkles className="h-3.5 w-3.5" />
              Thoughtful Essentials
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal md:text-5xl">
              Complimentary In-Room Care Kit
            </h2>
            <p className="mt-5 text-base leading-relaxed text-warm-gray">
              Every stay includes our custom-branded Sri Vishwa International
              toiletries tray prepared fresh by housekeeping—small touches that
              make your stay effortless from check-in to check-out.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ESSENTIAL_AMENITIES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-beige bg-ivory p-5"
                >
                  <div className="flex items-center gap-2 text-charcoal">
                    <Check className="h-4 w-4 text-champagne-dark" />
                    <h3 className="font-serif text-xl">{item.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-warm-gray">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery with Lightbox */}
      <GallerySection photos={gallery} />

      {/* Verified Guest Reviews */}
      <section id="reviews" className="bg-charcoal py-24 text-ivory lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">
                Guest Testimonials
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-ivory md:text-5xl">
                Loved by Our Guests
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-ivory/15 bg-charcoal-soft px-5 py-3">
                <span className="font-serif text-3xl text-champagne-light">
                  {settings.rating.toFixed(1)}
                </span>
                <div className="text-xs leading-tight">
                  <div className="flex gap-0.5 text-champagne">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-3.5 w-3.5 fill-champagne" />
                    ))}
                  </div>
                  <p className="mt-1 text-ivory/70">
                    {settings.reviewCount} Google Reviews
                  </p>
                </div>
              </div>

              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-champagne/60 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-champagne-light transition-all hover:bg-champagne hover:text-charcoal"
              >
                Google Maps Listing
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((rev, i) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-ivory/10 bg-charcoal-soft/70 p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-champagne">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-champagne text-champagne"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-champagne-light">
                    {rev.highlight}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                    “{rev.comment}”
                  </p>
                </div>
                <div className="mt-6 border-t border-ivory/10 pt-3 text-xs text-ivory/55">
                  {rev.guestName} • {rev.source}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Directions */}
      <section id="location" className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
              Location & Directions
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal md:text-5xl">
              Find Us in the Heart of Shivamogga
            </h2>
            <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-warm-gray">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" />
              <span>{settings.address}</span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light transition-all hover:bg-champagne hover:text-charcoal"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-all hover:border-champagne"
              >
                <Phone className="h-4 w-4 text-champagne-dark" />
                Call Property
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-beige bg-cream/60 p-5 text-xs text-warm-gray">
              <p className="font-semibold uppercase tracking-[0.16em] text-charcoal">
                Direct Transport Access
              </p>
              <p className="mt-1.5">
                Located right behind K.S.R.T.C Bus Stand on Main Road,
                Milagatta—making arrival simple for travellers arriving by bus
                or private vehicle.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[380px] overflow-hidden rounded-3xl border border-beige shadow-luxury md:h-[440px]">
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

      {/* Footer */}
      <footer className="border-t border-ivory/10 bg-charcoal py-14 text-ivory/80">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-serif text-2xl text-ivory">
              {settings.businessName}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-champagne">
              {settings.tagline}
            </p>
            <p className="mt-3 max-w-md text-xs text-ivory/60">
              {settings.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={buildWhatsAppUrl({ whatsapp: settings.whatsapp })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-4 py-2 hover:border-champagne hover:text-champagne-light"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-4 py-2 hover:border-champagne hover:text-champagne-light"
            >
              <Phone className="h-3.5 w-3.5" />
              {settings.phone}
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-champagne/40 px-4 py-2 text-champagne-light hover:bg-champagne hover:text-charcoal"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Owner Portal
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-ivory/10 px-5 pt-6 text-center text-[11px] text-ivory/45 lg:px-8">
          © {new Date().getFullYear()} {settings.businessName}, Shivamogga. All
          rights reserved.
        </div>
      </footer>

      {/* Room Detail Modal */}
      {detailRoom && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
          onClick={() => setDetailRoom(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-beige bg-ivory shadow-luxury"
          >
            <button
              onClick={() => setDetailRoom(null)}
              aria-label="Close room details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/70 text-ivory hover:bg-champagne hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={detailRoom.imageUrl}
              alt={detailRoom.name}
              className="h-64 w-full object-cover"
            />
            <div className="p-7">
              <p className="text-[10px] uppercase tracking-[0.22em] text-champagne-dark">
                {detailRoom.category}
              </p>
              <h3 className="mt-1 font-serif text-3xl text-charcoal">
                {detailRoom.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                {detailRoom.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {detailRoom.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-beige bg-white px-3 py-1 text-xs text-charcoal-soft"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between gap-4 border-t border-beige pt-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-warm-gray">
                    Tariff
                  </p>
                  <p className="font-serif text-2xl text-charcoal">
                    {detailRoom.pricePerNight
                      ? `₹${detailRoom.pricePerNight.toLocaleString("en-IN")} / night`
                      : "Enquire for rate"}
                  </p>
                </div>
                <button
                  onClick={() => {
                    const cat = detailRoom.category;
                    setDetailRoom(null);
                    openBooking({ roomCategory: cat });
                  }}
                  className="rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light hover:bg-champagne hover:text-charcoal"
                >
                  Book This Room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        settings={settings}
        rooms={rooms}
        initialData={bookingSeed}
      />

      <MobileBottomNav settings={settings} />
    </main>
  );
}
