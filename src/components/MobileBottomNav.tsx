"use client";

import { BedDouble, Home, Images, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export default function MobileBottomNav({ settings }: { settings: SiteSettings }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-beige bg-ivory/95 px-2 py-2.5 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-4 gap-1">
        <a
          href="#home"
          className="flex flex-col items-center gap-1 rounded-xl py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-obsidian"
        >
          <Home className="h-4 w-4 text-champagne-dark" />
          Home
        </a>
        <a
          href="#rooms"
          className="flex flex-col items-center gap-1 rounded-xl py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-obsidian"
        >
          <BedDouble className="h-4 w-4 text-champagne-dark" />
          Suites
        </a>
        <a
          href="#gallery"
          className="flex flex-col items-center gap-1 rounded-xl py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-obsidian"
        >
          <Images className="h-4 w-4 text-champagne-dark" />
          Gallery
        </a>
        <a
          href={`tel:${settings.phone.replace(/\s+/g, "")}`}
          className="flex flex-col items-center gap-1 rounded-xl bg-obsidian py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne-light"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
      </div>
    </nav>
  );
}
