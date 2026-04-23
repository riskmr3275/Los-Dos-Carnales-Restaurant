"use client";

import { UtensilsCrossed, Menu as MenuIcon, X, Phone } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Salsa Bar", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="w-full bg-[#1A0A00] sticky top-0 z-[100] border-b-4 border-[#FDD835]">
        <div className="w-full px-4 lg:px-10 mx-auto flex items-center justify-between h-[76px]">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer flex-shrink-0" onClick={() => scrollTo("#home")}>
            <div className="w-10 h-10 bg-[#C62828] rounded-full flex items-center justify-center border-2 border-[#FDD835]">
              <UtensilsCrossed className="w-5 h-5 text-[#FDD835]" />
            </div>
            <div className="flex flex-col leading-none">
              <span 
                className="text-[#FDD835] text-[17px] font-black tracking-wide uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Los Dos Carnales
              </span>
              <span 
                className="text-white/50 text-[9px] font-bold uppercase tracking-[0.25em]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Authentic Mexican Restaurant
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-[11px] font-bold text-white/70 tracking-[0.12em] uppercase hover:text-[#FDD835] transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: Phone + Mobile Toggle */}
          <div className="flex items-center gap-4 p-10">
            <a 
              href="tel:+15596412477"
              className="hidden sm:flex items-center gap-2 bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-bold tracking-widest uppercase px-5 py-2.5 transition-colors"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
            <button
              className="lg:hidden text-white hover:text-[#FDD835] transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#2A1000] border-t border-[#FDD835]/30 py-4 px-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-[12px] font-bold text-white/70 tracking-widest uppercase hover:text-[#FDD835] transition-colors text-left py-3 border-b border-white/10 last:border-0"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </button>
            ))}
            <a 
              href="tel:+15596412477"
              className="mt-2 flex items-center justify-center gap-2 bg-[#C62828] text-white text-[12px] font-bold tracking-widest uppercase px-5 py-3 transition-colors"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        )}
      </nav>

      {/* Top info bar */}
      <div className="w-full bg-[#C62828] px-4 py-2 flex items-center justify-center gap-6 text-white text-[11px] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-montserrat)" }}>
        <span>🕐 Open at 8:00 AM</span>
        <span className="text-[#FDD835]">·</span>
        <span>📍 40470 CA-41, Oakhurst, CA</span>
        <span className="text-[#FDD835]">·</span>
        <span>⭐ 4.5 (389 Reviews)</span>
      </div>
    </>
  );
}
