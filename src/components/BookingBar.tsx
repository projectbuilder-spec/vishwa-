"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, MessageCircle, Phone, Users } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

interface BookingBarProps {
  settings: SiteSettings;
  onCheckAvailability: (data: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    rooms: number;
  }) => void;
}

export default function BookingBar({
  settings,
  onCheckAvailability,
}: BookingBarProps) {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const waUrl = buildWhatsAppUrl({
    whatsapp: settings.whatsapp,
    checkIn,
    checkOut,
    adults,
    children,
    rooms,
  });

  return (
    <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:-mt-16 lg:px-8">
      <div className="rounded-3xl border border-beige/90 bg-ivory/98 p-5 shadow-luxury backdrop-blur-md md:p-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
              <Calendar className="h-3.5 w-3.5 text-champagne-dark" />
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              min={today}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-champagne focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
              <Calendar className="h-3.5 w-3.5 text-champagne-dark" />
              Check-out
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-champagne focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
              <Users className="h-3.5 w-3.5 text-champagne-dark" />
              Adults
            </label>
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-champagne focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Adult" : "Adults"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
              Children
            </label>
            <select
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-champagne focus:outline-none"
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Child" : "Children"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
              Rooms
            </label>
            <select
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-champagne focus:outline-none"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Room" : "Rooms"}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() =>
              onCheckAvailability({ checkIn, checkOut, adults, children, rooms })
            }
            className="w-full rounded-xl bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light transition-all hover:bg-champagne hover:text-charcoal"
          >
            Check Availability
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-beige/70 pt-3.5 text-xs text-warm-gray">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-champagne-dark" />
            <span>
              Check-in {settings.checkIn} • Check-out {settings.checkOut} •
              Verified rates shared on enquiry
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-charcoal transition-colors hover:text-champagne-dark"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
              WhatsApp Enquiry
            </a>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-charcoal transition-colors hover:text-champagne-dark"
            >
              <Phone className="h-3.5 w-3.5 text-champagne-dark" />
              {settings.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
