"use client";

import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Salsa Bar", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const foodPhotos = [
  "/mx_tacos.png",
  "/mx_fajitas.png",
  "/mx_burrito.png",
  "/mx_enchiladas.png",
  "/mx_salsa.png",
  "/mx_interior.png",
];

export default function Footer() {
  return (
    <footer className="bg-[#1A0A00] text-white">
      
      {/* Mexican flag stripe */}
      <div className="h-1.5 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32]" />

      {/* Main footer content */}
      <div className="max-w-[1200px] mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        
        {/* Brand column */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-[#C62828] rounded-full flex items-center justify-center border-2 border-[#FDD835]">
              <UtensilsCrossed className="w-5 h-5 text-[#FDD835]" />
            </div>
            <div>
              <div 
                className="text-[#FDD835] text-[15px] font-black tracking-wide uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Los Dos Carnales
              </div>
              <div 
                className="text-white/40 text-[9px] font-bold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Mexican Restaurant
              </div>
            </div>
          </div>
          <p className="text-white/50 text-[13px] leading-relaxed mb-6 max-w-[240px]">
            Authentic Mexican street food in Oakhurst, California — gateway to Yosemite. Fresh daily, large portions, real flavors.
          </p>
          <div className="space-y-2 text-[13px] text-white/60">
            <p>📍 40470 CA-41, Oakhurst, CA 93644</p>
            <p>🕐 Open Daily from 8:00 AM</p>
            <p>⭐ 4.5 / 5 — 389 Google Reviews</p>
            <p>💵 $10–$20 per person</p>
          </div>
        </div>

        {/* Links column */}
        <div className="flex flex-col items-center">
          <h4 
            className="text-[11px] text-[#FDD835] font-black uppercase tracking-[0.2em] mb-8"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3 items-center">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-white/50 text-[13px] font-bold uppercase tracking-widest hover:text-[#FDD835] transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 bg-[#C62828] text-white text-center p-4">
            <p 
              className="text-[10px] font-black uppercase tracking-widest text-[#FDD835] mb-1"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              No Delivery
            </p>
            <p className="text-[12px] font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>Dine-In &amp; Takeaway Only</p>
          </div>
        </div>

        {/* Instagram / Photo grid */}
        <div>
          <h4 
            className="text-[11px] text-[#FDD835] font-black uppercase tracking-[0.2em] mb-8"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Dishes
          </h4>
          <div className="grid grid-cols-3 gap-1.5">
            {foodPhotos.map((src, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden border border-white/10 hover:border-[#FDD835] transition-colors cursor-pointer">
                <Image 
                  src={src} 
                  alt={`Food photo ${idx + 1}`}
                  fill 
                  className="object-cover opacity-70 hover:opacity-100 transition-opacity" 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-[11px] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-montserrat)" }}>
          <span>© 2025 Los Dos Carnales Restaurant. All rights reserved.</span>
          <span className="text-[#FDD835]/60">🌮 Authentic Mexican Flavor Since Day One 🌮</span>
        </div>
      </div>
    </footer>
  );
}
