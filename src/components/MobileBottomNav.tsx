"use client";

import { BedDouble, Home, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

export default function MobileBottomNav({ settings }: { settings: SiteSettings }) {
  const waUrl = buildWhatsAppUrl({ whatsapp: settings.whatsapp });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-beige bg-ivory/95 px-2 py-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-4 gap-1">
        <a
          href="#home"
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium uppercase tracking-wider text-charcoal"
        >
          <Home className="h-4 w-4 text-champagne-dark" />
          Home
        </a>
        <a
          href="#rooms"
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium uppercase tracking-wider text-charcoal"
        >
          <BedDouble className="h-4 w-4 text-champagne-dark" />
          Rooms
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium uppercase tracking-wider text-emerald-800"
        >
          <MessageCircle className="h-4 w-4 text-emerald-700" />
          WhatsApp
        </a>
        <a
          href={`tel:${settings.phone.replace(/\s+/g, "")}`}
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium uppercase tracking-wider text-charcoal"
        >
          <Phone className="h-4 w-4 text-champagne-dark" />
          Call
        </a>
      </div>
    </nav>
  );
}
