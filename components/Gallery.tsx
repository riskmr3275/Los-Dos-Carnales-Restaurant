"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const gallery = [
  { id: 1, src: "/mx_tacos.png", alt: "Steak Tacos", caption: "Steak Tacos" },
  { id: 2, src: "/mx_fajitas.png", alt: "Chicken Fajitas", caption: "Chicken Fajitas" },
  { id: 3, src: "/mx_burrito.png", alt: "Burrito Supreme", caption: "Burrito Supreme" },
  { id: 4, src: "/mx_interior.png", alt: "Restaurant Interior", caption: "Our Dining Room" },
  { id: 5, src: "/mx_enchiladas.png", alt: "Chicken Enchiladas", caption: "Enchiladas" },
  { id: 6, src: "/mx_salsa.png", alt: "Salsa Bar", caption: "Famous Salsa Bar" },
];

export default function Gallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-t-4 border-[#FDD835]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span 
            className="inline-block bg-[#C62828] text-white text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            📸 Gallery
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-[#1A0A00] uppercase"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            A Feast for <span className="text-[#C62828]">the Eyes</span>
          </h2>
        </motion.div>

        {/* Main large image + thumbnails */}
        <div className="grid lg:grid-cols-3 gap-4">
          
          {/* Featured large image */}
          <div 
            className="lg:col-span-2 relative aspect-[4/3] overflow-hidden border-4 border-[#FDD835] cursor-pointer group"
            onClick={() => setLightboxOpen(true)}
          >
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={gallery[activeIdx].src}
                alt={gallery[activeIdx].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 p-6 pointer-events-none">
              <span 
                className="text-white font-black text-xl uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {gallery[activeIdx].caption}
              </span>
            </div>
            <div className="absolute top-4 right-4 bg-[#C62828] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontFamily: "var(--font-montserrat)" }}>
              Click to Zoom
            </div>
          </div>

          {/* Thumbnail grid */}
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-3">
            {gallery.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => setActiveIdx(idx)}
                className={`relative aspect-square overflow-hidden cursor-pointer border-2 transition-all ${
                  activeIdx === idx ? "border-[#C62828] opacity-100" : "border-transparent opacity-70 hover:opacity-100 hover:border-[#FDD835]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative w-full max-w-4xl aspect-[4/3]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={gallery[activeIdx].src}
              alt={gallery[activeIdx].alt}
              fill
              className="object-contain"
            />
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute -top-12 right-0 text-white/60 hover:text-white text-[11px] font-black uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
