"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteSettings } from "@/lib/types";

interface NavbarProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { label: "Story", href: "#about" },
  { label: "Suites", href: "#rooms" },
  { label: "Panorama", href: "#showcase" },
  { label: "Rates", href: "#rates" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar({ settings }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-xl border-b border-charcoal/10 py-3.5"
            : "bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 lg:px-10">
          <a href="#home" className="group flex items-center gap-3.5">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ${
                scrolled
                  ? "border-champagne/80 bg-obsidian text-champagne-light"
                  : "border-champagne-light/60 bg-obsidian/45 text-champagne-light backdrop-blur-sm"
              }`}
            >
              <span className="font-serif text-base font-medium tracking-[0.14em]">
                SV
              </span>
            </div>
            <div className="leading-none">
              <p
                className={`font-serif text-lg font-medium tracking-[0.04em] transition-colors duration-500 md:text-[21px] ${
                  scrolled ? "text-obsidian" : "text-ivory"
                }`}
              >
                {settings.businessName}
              </p>
              <p
                className={`mt-1 text-[9px] uppercase tracking-[0.34em] transition-colors duration-500 ${
                  scrolled ? "text-warm-gray" : "text-champagne-light/90"
                }`}
              >
                Shivamogga • Karnataka
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 hover:text-champagne after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? "text-charcoal/80" : "text-ivory/85"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                scrolled
                  ? "border-charcoal bg-obsidian text-champagne-light hover:bg-champagne hover:border-champagne hover:text-obsidian"
                  : "border-champagne-light/55 bg-obsidian/35 text-ivory backdrop-blur-sm hover:bg-champagne hover:border-champagne hover:text-obsidian"
              }`}
            >
              <Phone className="h-3 w-3" />
              <span>Call Desk</span>
            </a>
            <Link
              href="/admin"
              title="Owner Portal"
              aria-label="Owner Portal"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                scrolled
                  ? "border-beige text-warm-gray hover:border-champagne hover:text-obsidian"
                  : "border-ivory/25 text-ivory/75 hover:border-champagne-light hover:text-champagne-light"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-beige text-obsidian"
                : "border-ivory/35 text-ivory bg-obsidian/35 backdrop-blur-sm"
            }`}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-obsidian text-ivory lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-5">
              <span className="font-serif text-xl tracking-wide text-champagne-light">
                {settings.businessName}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-5 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 font-serif text-4xl font-light text-ivory transition-colors hover:text-champagne-light"
                >
                  <span className="font-sans text-[10px] tracking-[0.25em] text-champagne/70">
                    0{i + 1}
                  </span>
                  <span className="italic group-hover:not-italic">{link.label}</span>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-ivory/10 px-8 py-7">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-obsidian"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {settings.phone}
              </a>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-ivory/20 py-3 text-[10px] uppercase tracking-[0.24em] text-ivory/75"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
                Owner Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
