"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteSettings } from "@/lib/types";

interface NavbarProps {
  settings: SiteSettings;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Showcase", href: "#showcase" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar({ settings, onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-beige/70 py-3 shadow-sm"
            : "bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? "border-champagne bg-charcoal text-champagne"
                  : "border-champagne-light/70 bg-charcoal/40 text-champagne-light backdrop-blur-sm"
              }`}
            >
              <span className="font-serif text-lg font-semibold tracking-wider">
                SV
              </span>
            </div>
            <div className="leading-tight">
              <p
                className={`font-serif text-lg font-semibold tracking-wide transition-colors md:text-xl ${
                  scrolled ? "text-charcoal" : "text-ivory"
                }`}
              >
                {settings.businessName}
              </p>
              <p
                className={`text-[10px] uppercase tracking-[0.22em] transition-colors ${
                  scrolled ? "text-warm-gray" : "text-champagne-light/90"
                }`}
              >
                Shivamogga
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-champagne ${
                  scrolled ? "text-charcoal-soft" : "text-ivory/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs tracking-wider transition-all ${
                scrolled
                  ? "border-beige text-charcoal hover:border-champagne hover:text-champagne-dark"
                  : "border-ivory/30 text-ivory hover:border-champagne-light hover:text-champagne-light"
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call</span>
            </a>
            <button
              onClick={onBookClick}
              className="rounded-full bg-champagne px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition-all hover:bg-champagne-light shadow-gold"
            >
              Book Stay
            </button>
            <Link
              href="/admin"
              title="Owner Portal"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? "border-beige text-warm-gray hover:border-champagne hover:text-charcoal"
                  : "border-ivory/25 text-ivory/80 hover:border-champagne-light hover:text-champagne-light"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-beige text-charcoal"
                : "border-ivory/40 text-ivory bg-charcoal/30 backdrop-blur-sm"
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur-lg lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-xl text-ivory">
                {settings.businessName}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-6 px-8 pt-10">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-3xl text-ivory transition-colors hover:text-champagne"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-6 flex flex-col gap-3 border-t border-ivory/15 pt-6">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onBookClick();
                  }}
                  className="rounded-full bg-champagne py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] text-charcoal"
                >
                  Book Your Stay
                </button>
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full border border-ivory/25 py-3 text-xs uppercase tracking-[0.2em] text-ivory/80"
                >
                  <ShieldCheck className="h-4 w-4 text-champagne" />
                  Owner Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
