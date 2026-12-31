"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";
import { addBookingEnquiry } from "@/lib/store";
import type { Room, SiteSettings } from "@/lib/types";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  settings: SiteSettings;
  rooms: Room[];
  initialData?: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    rooms?: number;
    roomCategory?: string;
  };
}

export default function BookingModal({
  open,
  onClose,
  settings,
  rooms,
  initialData,
}: BookingModalProps) {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [roomCategory, setRoomCategory] = useState(
    initialData?.roomCategory || "Deluxe Room"
  );
  const [checkIn, setCheckIn] = useState(initialData?.checkIn || today);
  const [checkOut, setCheckOut] = useState(initialData?.checkOut || tomorrow);
  const [adults, setAdults] = useState(initialData?.adults ?? 2);
  const [children, setChildren] = useState(initialData?.children ?? 0);
  const [roomsCount, setRoomsCount] = useState(initialData?.rooms ?? 1);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      if (initialData?.checkIn) setCheckIn(initialData.checkIn);
      if (initialData?.checkOut) setCheckOut(initialData.checkOut);
      if (initialData?.adults !== undefined) setAdults(initialData.adults);
      if (initialData?.children !== undefined) setChildren(initialData.children);
      if (initialData?.rooms !== undefined) setRoomsCount(initialData.rooms);
      if (initialData?.roomCategory) setRoomCategory(initialData.roomCategory);
    }
  }, [open, initialData]);

  const waUrl = buildWhatsAppUrl({
    whatsapp: settings.whatsapp,
    guestName: guestName || undefined,
    roomCategory,
    checkIn,
    checkOut,
    adults,
    children,
    rooms: roomsCount,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    addBookingEnquiry({
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      roomCategory,
      checkIn,
      checkOut,
      adults,
      children,
      roomsCount,
      notes: notes.trim() || undefined,
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-beige bg-ivory p-6 shadow-luxury md:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close booking dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-beige text-warm-gray hover:border-champagne hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
              Reservation Enquiry
            </p>
            <h3 className="mt-2 font-serif text-3xl text-charcoal">
              Plan Your Stay
            </h3>
            <p className="mt-1 text-xs text-warm-gray">
              Check-in {settings.checkIn} • Check-out {settings.checkOut}. Rates
              and availability are confirmed directly by the property.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-champagne/40 bg-white p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-champagne-dark" />
                <h4 className="mt-3 font-serif text-2xl text-charcoal">
                  Enquiry Saved
                </h4>
                <p className="mt-2 text-sm text-warm-gray">
                  Thank you, <span className="font-medium text-charcoal">{guestName}</span>.
                  Your enquiry has been recorded for the owner dashboard. For
                  instant confirmation, continue on WhatsApp or call us directly.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-charcoal hover:text-ivory"
                  >
                    <Phone className="h-4 w-4" />
                    Call Property
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91"
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                    Room Category
                  </label>
                  <select
                    value={roomCategory}
                    onChange={(e) => setRoomCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
                  >
                    {rooms.map((r) => (
                      <option key={r.id} value={r.category}>
                        {r.category}{" "}
                        {r.pricePerNight ? `(₹${r.pricePerNight}/night)` : "(Enquire for rate)"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      min={today}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Adults
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Children
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={8}
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                      Rooms
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-beige bg-white px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-gray">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Early arrival, extra bed enquiry, etc."
                    className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2 text-sm focus:border-champagne focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="flex-1 rounded-full bg-charcoal py-3 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-light transition-all hover:bg-champagne hover:text-charcoal"
                  >
                    Submit Enquiry
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-emerald-700/40 bg-emerald-50 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 hover:bg-emerald-700 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Direct
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
